#!/usr/bin/env node
import {randomBytes,createHash} from 'node:crypto';
import {mkdirSync,readFileSync,writeFileSync,existsSync,chmodSync} from 'node:fs';
import {resolve,dirname,join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';

const args=process.argv.slice(2), options={};
for(let i=0;i<args.length;i++){
  if(args[i]==='--start'){options.start=true;continue;}
  if(!args[i].startsWith('--')||!args[i+1]||args[i+1].startsWith('--'))throw new Error('Expected --name value');
  const key=args[i].slice(2);if(options[key]!==undefined)throw new Error(`Duplicate --${key}`);options[key]=args[++i];
}
const required=['directory','issuer','product','client-id','redirect-uri','admin-login'];
const supported=new Set([...required,'logout-uri','port','image','start']);
for(const name of Object.keys(options))if(!supported.has(name))throw new Error(`Unknown --${name}`);
for(const name of required)if(!options[name])throw new Error(`Missing --${name}`);
if(!['yourtask','yourwiki','yourdash'].includes(options.product))throw new Error('Unsupported product');
const origin=new URL(options.issuer);
if(origin.origin!==options.issuer||origin.username||origin.password||origin.protocol!=='https:'&&!(origin.protocol==='http:'&&['localhost','127.0.0.1'].includes(origin.hostname)))throw new Error('Issuer must be an HTTPS origin (HTTP allowed only on localhost)');
const validateUri=value=>{
  const url=new URL(value);if(url.hash||url.username||url.password||url.protocol!=='https:'&&!(url.protocol==='http:'&&['localhost','127.0.0.1'].includes(url.hostname)))throw new Error('Invalid callback/logout URL');return url.href;
};
if(!/^[a-z0-9-]{2,40}$/.test(options['client-id']))throw new Error('Invalid client ID');
if(!/^[A-Za-z0-9][A-Za-z0-9._-]{1,63}$/.test(options['admin-login']))throw new Error('Invalid admin login');
const port=Number(options.port??3200);if(!Number.isInteger(port)||port<1||port>65535)throw new Error('Invalid port');
const kit=dirname(fileURLToPath(import.meta.url));
const manifest=existsSync(join(kit,'manifest.json'))?JSON.parse(readFileSync(join(kit,'manifest.json'),'utf8')):{};
const image=options.image??manifest.image;
if(!/^sha256:[a-f0-9]{64}$/.test(image??''))throw new Error('A built kit manifest or --image sha256:<immutable local image ID> is required');
const directory=resolve(options.directory);mkdirSync(directory,{recursive:true,mode:0o700});
chmodSync(directory,0o700);
const secretDir=join(directory,'secrets');mkdirSync(secretDir,{recursive:true,mode:0o700});chmodSync(secretDir,0o700);
const configPath=join(secretDir,'installation.json');
let installation;
if(existsSync(configPath)){
  installation=JSON.parse(readFileSync(configPath,'utf8'));
  if(installation.issuer!==options.issuer||installation.product!==options.product||installation.adminLogin!==options['admin-login']||installation.client.id!==options['client-id'])throw new Error('Existing installation identity differs; use a separate directory');
  for(const key of ['data-key','backup-key'])if(!existsSync(join(secretDir,key)))throw new Error(`Existing installation is missing ${key}; restore it instead of generating a replacement`);
}else installation={issuer:options.issuer,product:options.product,adminLogin:options['admin-login'],productUrl:new URL(options['redirect-uri']).origin,adminPassword:randomBytes(24).toString('base64url'),client:{id:options['client-id'],secret:randomBytes(32).toString('base64url')}};
installation.client={...installation.client,name:options.product,redirectUris:[validateUri(options['redirect-uri'])],postLogoutRedirectUris:options['logout-uri']?[validateUri(options['logout-uri'])]:[]};
// Individual secret bind mounts are readable by the image's UID 10002. Their
// parent directory is owner-only on the host. Never expose this directory via HTTP.
writeFileSync(configPath,JSON.stringify(installation)+'\n',{mode:0o644});chmodSync(configPath,0o644);
for(const file of ['data-key','backup-key'])if(!existsSync(join(secretDir,file)))writeFileSync(join(secretDir,file),randomBytes(32).toString('base64')+'\n',{mode:0o644});
writeFileSync(join(secretDir,'client-secret'),installation.client.secret,{mode:0o600});
writeFileSync(join(secretDir,'bootstrap-password'),installation.adminPassword+'\n',{mode:0o600});
for(const file of ['client-secret','bootstrap-password'])chmodSync(join(secretDir,file),0o600);
const q=JSON.stringify;
const compose=`name: integrated-${options.product}-${createHash('sha256').update(directory).digest('hex').slice(0,10)}
services:
  identity:
    image: ${q(image)}
    pull_policy: never
    restart: unless-stopped
    environment:
      YOURSPACE_PUBLIC_URL: ${q(options.issuer)}
      YOURSPACE_HOST: 0.0.0.0
      YOURSPACE_PORT: '3200'
      YOURSPACE_DATABASE: /data/identity.sqlite3
      YOURSPACE_DATA_KEY_FILE: /run/secrets/data-key
      YOURSPACE_BACKUP_KEY_FILE: /run/secrets/backup-key
      YOURSPACE_BACKUP_DIR: /backups
    ports:
      - ${q(`127.0.0.1:${port}:3200`)}
    volumes:
      - identity-data:/data
      - identity-backups:/backups
      - type: bind
        source: ${q(configPath)}
        target: /run/secrets/installation
        read_only: true
      - type: bind
        source: ${q(join(secretDir,'data-key'))}
        target: /run/secrets/data-key
        read_only: true
      - type: bind
        source: ${q(join(secretDir,'backup-key'))}
        target: /run/secrets/backup-key
        read_only: true
    read_only: true
    tmpfs: [/tmp]
    cap_drop: [ALL]
    security_opt: [no-new-privileges:true]
    healthcheck:
      test: [CMD, node, -e, "fetch('http://127.0.0.1:3200/health').then(r=>{if(!r.ok)process.exit(1)}).catch(()=>process.exit(1))"]
      interval: 2s
      timeout: 2s
      retries: 30
volumes:
  identity-data:
  identity-backups:
`;
writeFileSync(join(directory,'compose.yaml'),compose);
function docker(args){const result=spawnSync('docker',args,{encoding:'utf8'});if(result.status!==0)throw new Error(result.stderr||'Docker failed');return result.stdout.trim();}
const dc=['compose','--project-directory',directory,'-f',join(directory,'compose.yaml')];
let bootstrap=existsSync(join(directory,'bootstrap.json'))?JSON.parse(readFileSync(join(directory,'bootstrap.json'),'utf8')):undefined;
if(options.start){
  if(existsSync(join(kit,'image.tar')))docker(['load','--input',join(kit,'image.tar')]);
  docker([...dc,'up','-d','--wait','--wait-timeout','60','identity']);
  bootstrap=JSON.parse(docker([...dc,'exec','-T','identity','cat','/data/bootstrap.json']));
  writeFileSync(join(directory,'bootstrap.json'),JSON.stringify(bootstrap)+'\n',{mode:0o600});
}
const prefix={yourtask:'YOURTASK_OIDC',yourwiki:'YOURWIKI_OIDC',yourdash:'OIDC'}[options.product];
const variables={};
if(options.product==='yourtask')variables.YOURTASK_AUTH_PROVIDER='external';
if(options.product==='yourwiki')variables.YOURWIKI_AUTH_MODE='oidc';
variables[prefix+'_ISSUER']=options.issuer;variables[prefix+'_CLIENT_ID']=installation.client.id;
variables[prefix+(options.product==='yourwiki'?'_CLIENT_SECRET_FILE':'_CLIENT_SECRET')]=options.product==='yourwiki'?'/run/secrets/oidc-client':installation.client.secret;
// The consumer owns role mapping. Expose the engine-issued subject for its helper.
if(bootstrap){
  variables.INTEGRATED_AUTH_ADMIN_SUBJECT=bootstrap.subject;
  if(options.product==='yourtask')variables.YOURTASK_BOOTSTRAP_ADMIN_SUBJECT=bootstrap.subject;
  if(options.product==='yourdash')variables.YOURDASH_FIRST_ADMIN_SUB=bootstrap.subject;
}
writeFileSync(join(directory,'consumer.env'),Object.entries(variables).map(([k,v])=>`${k}=${v}`).join('\n')+'\n',{mode:0o600});
console.log(`Installation configured at ${directory}. Bootstrap credentials: secrets/bootstrap-password. ${bootstrap?'Identity healthy; bootstrap.json contains the administrator subject.':'Start with docker compose --project-directory '+directory+' -f '+join(directory,'compose.yaml')+' up -d identity, or rerun with --start.'}`);
