#!/usr/bin/env node
import {spawnSync} from 'node:child_process';
import {readFileSync,writeFileSync,mkdirSync,copyFileSync,chmodSync,existsSync,readdirSync} from 'node:fs';
import {resolve,dirname,join} from 'node:path';
import {fileURLToPath} from 'node:url';
const product=process.env.INTEGRATED_AUTH_PRODUCT;
if(!['yourtask','yourwiki','yourdash'].includes(product))throw Error('Invalid product');
const root=process.cwd();
const args=process.argv.slice(2), opts={};
if(args.includes('--help')){console.log('Usage: node install-integrated.mjs --issuer HTTPS_ORIGIN --public-url HTTPS_ORIGIN --admin-login NAME --port PORT');process.exit(0);}
for(let i=0;i<args.length;i++){if(!args[i].startsWith('--')||!args[i+1])throw Error('Use --issuer URL --public-url URL --admin-login NAME --port PORT');opts[args[i].slice(2)]=args[++i];}
for(const key of ['issuer','public-url','admin-login','port'])if(!opts[key])throw Error('Missing --'+key);
const url=new URL(opts['public-url']);if(url.origin!==opts['public-url']||url.protocol!=='https:')throw Error('Public URL must be an HTTPS origin');
const callback={yourtask:'/api/v1/auth/callback',yourwiki:'/api/auth/yourspace/callback',yourdash:'/auth/callback'}[product];
const identity=resolve('identity');
const marker=join(identity,'consumer-install.json');
if(existsSync(identity) && !existsSync(marker))throw Error('Existing identity directory was not created by this helper');
function run(command, argv){const result=spawnSync(command,argv,{stdio:'inherit'});if(result.status!==0)throw Error(command+' failed');}
const envfile=product==='yourwiki'?'runtime.env':'.env';
if(!existsSync(envfile) || !existsSync('.env'))throw Error('Configure the product environment from its examples first');
if(!existsSync('integrated-auth/install.mjs') || !existsSync('integrated-auth/image.tar'))throw Error('Integrated identity bundle is incomplete');
const original=readFileSync(envfile,'utf8');
if(!existsSync(marker)){
 if(product==='yourtask' && existsSync('data') && readdirSync('data').length)throw Error('Existing product data requires an explicit identity migration');
 const modeKey=product==='yourtask'?'YOURTASK_AUTH_PROVIDER':product==='yourwiki'?'YOURWIKI_AUTH_MODE':null;
 const configuredMode=modeKey && original.match(new RegExp('^'+modeKey+'=(.*)$','m'))?.[1]?.trim();
 if(configuredMode && configuredMode!==(product==='yourtask'?'external':'oidc'))throw Error('Existing authentication mode requires explicit identity migration');
 const issuerKey=product==='yourtask'?'YOURTASK_OIDC_ISSUER':product==='yourwiki'?'YOURWIKI_OIDC_ISSUER':'OIDC_ISSUER';
 const configuredIssuer=original.match(new RegExp('^'+issuerKey+'=(.*)$','m'))?.[1]?.trim();
 const exampleIssuers=['https://identity.example.org','https://id.example.org/realms/team','https://identity.example.org/realms/company'];
 if(configuredIssuer && !exampleIssuers.includes(configuredIssuer))throw Error('Existing issuer requires explicit identity migration');
 const sensitive=product==='yourtask'?['YOURTASK_BOOTSTRAP_ADMIN_SUBJECT','YOURTASK_OIDC_CLIENT_SECRET']:product==='yourdash'?['YOURDASH_FIRST_ADMIN_SUB','OIDC_CLIENT_SECRET']:['YOURWIKI_OIDC_CLIENT_SECRET_FILE'];
 for(const key of sensitive){const value=original.match(new RegExp('^'+key+'=(.*)$','m'))?.[1]?.trim();if(value && !value.startsWith('replace-with-') && !(product==='yourwiki' && value==='/run/secrets/oidc-client'))throw Error('Existing '+key+' prevents new identity setup; migrate explicitly');}
 mkdirSync(identity,{recursive:true,mode:0o700});writeFileSync(marker,JSON.stringify({product,issuer:opts.issuer,publicUrl:opts['public-url'],adminLogin:opts['admin-login']})+'\n',{mode:0o600});
}else{const state=JSON.parse(readFileSync(marker,'utf8'));if(state.product!==product||state.issuer!==opts.issuer||state.publicUrl!==opts['public-url']||state.adminLogin!==opts['admin-login'])throw Error('Identity setup parameters changed');}

run(process.execPath,['integrated-auth/install.mjs','--directory',identity,'--issuer',opts.issuer,'--product',product,'--client-id',product,'--redirect-uri',opts['public-url']+callback,'--admin-login',opts['admin-login'],'--port',opts.port,'--start']);
const values=readFileSync(join(identity,'consumer.env'),'utf8').trim().split('\n').map(line=>{const i=line.indexOf('=');return [line.slice(0,i),line.slice(i+1)];});
const subject=values.find(([k])=>k==='INTEGRATED_AUTH_ADMIN_SUBJECT')?.[1];if(!subject)throw Error('Provider did not return an administrator subject');
const updates=Object.fromEntries(values.filter(([k])=>k!=='INTEGRATED_AUTH_ADMIN_SUBJECT'));
if(product==='yourtask'){updates.YOURTASK_BOOTSTRAP_ADMIN_SUBJECT=subject;updates.YOURTASK_PUBLIC_URL=opts['public-url'];}
if(product==='yourdash'){updates.YOURDASH_FIRST_ADMIN_SUB=subject;updates.YOURDASH_ORIGIN=opts['public-url'];}
if(product==='yourwiki')updates.YOURWIKI_PUBLIC_URL=opts['public-url'];
const existing=readFileSync(envfile,'utf8').split('\n').filter(line=>!Object.hasOwn(updates,line.split('=',1)[0]));
writeFileSync(envfile,existing.join('\n').replace(/\n*$/,'\n')+Object.entries(updates).map(([k,v])=>`${k}=${v}`).join('\n')+'\n',{mode:0o600});chmodSync(envfile,0o600);
if(product==='yourwiki'){
 mkdirSync('secrets',{recursive:true,mode:0o700});mkdirSync('config',{recursive:true,mode:0o700});
 copyFileSync(join(identity,'secrets/client-secret'),'secrets/oidc-client');chmodSync('secrets/oidc-client',0o600);
 writeFileSync('config/admin.json',JSON.stringify({publicUrl:opts['public-url'],username:opts['admin-login'],displayName:opts['admin-login'],issuer:opts.issuer,subject})+'\n',{mode:0o600});
 // The product image runs as UID 10001; adjust the mounted secret without requiring host sudo.
 const image=process.env.YOURWIKI_IMAGE || readFileSync('.env','utf8').match(/^YOURWIKI_IMAGE=(.+)$/m)?.[1];if(!image)throw Error('Set YOURWIKI_IMAGE in .env');
 run('docker',['run','--rm','--user','0','--entrypoint','sh','-v',resolve('secrets')+':/secrets',image,'-c','chown 10001:10001 /secrets/oidc-client && chmod 600 /secrets/oidc-client']);
 const state=JSON.parse(readFileSync(marker,'utf8'));
 if(!state.wikiInitialized){
  run('docker',['compose','run','--rm','maintenance','init-oidc','/config/admin.json']);
  state.wikiInitialized=true;writeFileSync(marker,JSON.stringify(state)+'\n',{mode:0o600});
 }
 run('docker',['compose','up','-d','--wait','--wait-timeout','120','web','provider','conversion']);
}else if(product==='yourtask'){
 const image=process.env.YOURTASK_IMAGE || readFileSync('.env','utf8').match(/^YOURTASK_IMAGE=(.+)$/m)?.[1];if(!image)throw Error('Set YOURTASK_IMAGE in .env');
 mkdirSync('data',{recursive:true,mode:0o700});
 run('docker',['run','--rm','--user','0','--entrypoint','sh','-v',resolve('data')+':/data',image,'-c','chown 1000:1000 /data && chmod 700 /data']);
 run('docker',['compose','up','-d','--wait','--wait-timeout','120']);
}else run('docker',['compose','up','-d','--wait','--wait-timeout','120']);
console.log('Integrated identity and '+product+' started. Bootstrap password: '+join(identity,'secrets/bootstrap-password'));
