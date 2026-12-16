import {productsRoot} from './product-path.mjs';
// Run from the Ecosystem checkout to update the four standalone installation pins.
// A product can verify its lock without the SDK checkout or network.
import {createHash} from 'node:crypto';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {resolve,dirname,relative} from 'node:path';
import {readFileSync,writeFileSync,mkdirSync,readdirSync} from 'node:fs';
const root=fileURLToPath(new URL('../',import.meta.url));
const suite=productsRoot();
const products=['YourSpace','YourTask','yourwiki','YourDash'];
const version=JSON.parse(readFileSync(resolve(root,'package.json'))).version;
const scripts=['admin-guide','api-key-management','libpq-options','login-return','maintenance-page','postgres-transport','shell-ui','signing-keys','theme-policy','shared-ui','api-error','identity-freshness','session-outage','ops'];
const fileSet=new Set();

function walk(dir,include){
  for(const entry of readdirSync(dir,{withFileTypes:true})){
    if(entry.name.startsWith('.') || ['node_modules','dist','output','test-results','evidence'].includes(entry.name))continue;
    const path=resolve(dir,entry.name);
    if(entry.isDirectory())walk(path,include);
    else if(entry.isFile()&&include(path))fileSet.add(path);
  }
}
function hash(path){
  return createHash('sha256').update(readFileSync(path)).digest('hex');
}
function list(base){
  return [...fileSet].sort().map(path=>hash(path)+'  '+relative(base,path)).join('\n')+'\n';
}
function record(path,expected){
  if(process.argv.includes('--write')){
    mkdirSync(dirname(path),{recursive:true});writeFileSync(path,expected);
  }else if(readFileSync(path,'utf8')!==expected)throw Error('SDK contract lock differs: '+path);
}
// The SDK repository alone can check its published canonical sources.
walk(resolve(root,'starter'),path=>/\.(?:mjs|ts|json|css)$/.test(path) && !path.includes('/node_modules/'));
fileSet.add(resolve(root,'docs/admin-api-access.md'));
fileSet.add(resolve(root,'scripts/render-session-banner.mjs'));
fileSet.add(resolve(root,'scripts/product-path.mjs'));
for(const name of scripts)fileSet.add(resolve(root,'scripts/sync-'+name+'.mjs'));
record(resolve(root,'contracts/SDK.sha256'),list(root));
if(!process.argv.includes('--sdk-only')){
  for(const name of scripts){
    const checked=spawnSync(process.execPath,[resolve(root,'scripts/sync-'+name+'.mjs'),'--check'],{stdio:'inherit'});
    if(checked.status!==0)throw Error('Synchronize '+name+' before updating the contract pins');
  }
  for(const product of products){
    const base=resolve(suite,product);fileSet.clear();
    // Scope the fingerprints to SDK-owned modules. Other application files can evolve independently.
    const extra={
      YourSpace:['public/theme.js','public/shell-ui.js','public/shell-ui.d.ts','public/sdk-shell.css'],
      YourDash:['frontend/sdk-theme.ts','vendor/sdk/shell-ui/shell-ui.js','vendor/sdk/shell-ui/shell-ui.css','vendor/sdk/shell-ui/shell-ui.d.ts'],
      YourTask:['tools/database-postgres/libpq-options.json'],
      yourwiki:[],
    }[product];
    walk(base,path=>/(?:^|\/)(?:sdk-)?(?:session-banner-template|session-heartbeat|session-outage|api-session-heartbeat)\.(?:js|ts|css)$/.test(path)||/(?:^|\/)sdk-(?:api-key-management|api-error|identity-freshness|libpq|return-path|maintenance|compile-css|directory-search|interactions|backup-stage|queue-timing|postgres-transport|postgres-migration-ledger|signing-keys)\.(?:ts|mjs|js)$/.test(path)||
      /\/apps\/(?:api|server|web)\/(?:src\/sdk|vendor)\/(?:theme|return-path|maintenance|directory-search|interactions|api-error|shell-ui)\.(?:ts|js|d\.ts|css)$/.test(path));
    fileSet.add(resolve(base,'docs/admin-api-access.md'));
    for(const entry of extra)fileSet.add(resolve(base,entry));
    const versionStamp = resolve(base, 'vendor/contracts/sdk-version.txt');
    record(versionStamp, version + '\n');
    fileSet.add(versionStamp);
    const tokenVersion = JSON.parse(readFileSync(resolve(root, 'packages/tokens/package.json'))).version;
    fileSet.add(resolve(base, 'vendor/sdk/yourworkspace-tokens-' + tokenVersion + '.tgz'));
    if (product !== 'YourSpace') {
      const uiVersion = JSON.parse(readFileSync(resolve(root, 'packages/ui/package.json'))).version;
      fileSet.add(resolve(base, 'vendor/sdk/yourworkspace-ui-' + uiVersion + '.tgz'));
    }
    const contents=list(base);
    record(resolve(base,'vendor/contracts/SDK.sha256'),contents);
    record(resolve(root,'contracts',product+'.sha256'),contents);
  }
}
