import {execFileSync} from 'node:child_process';
import {mkdtempSync,mkdirSync,writeFileSync,rmSync,readFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
const dir=mkdtempSync(join(tmpdir(),'yws-auth-ui-consumer-'));
try {
 const vendor=join(dir,'vendor');mkdirSync(vendor);
 const dependencies={};
 for(const name of ['core','auth-ui']) {
  const pkg=JSON.parse(readFileSync(join(root,'packages',name,'package.json'),'utf8'));
  execFileSync('npm',['run','build'],{cwd:join(root,'packages',name),stdio:'inherit'});
  execFileSync('pnpm',['pack','--pack-destination',vendor],{cwd:join(root,'packages',name),stdio:'inherit'});
  dependencies[pkg.name]=`file:vendor/yourworkspace-${name}-${pkg.version}.tgz`;
 }
 writeFileSync(join(dir,'package.json'),JSON.stringify({name:'isolated-auth-ui-consumer',private:true,type:'module',dependencies}));
 execFileSync('npm',['install','--offline','--ignore-scripts','--no-audit','--no-fund','--cache',join(dir,'cache')],{cwd:dir,stdio:'inherit'});
 writeFileSync(join(dir,'verify.mjs'),`import assert from 'node:assert/strict';
import {Html,html} from '@yourworkspace/core';
import {loginCard,invitationCard,invitationCreateForm} from '@yourworkspace/auth-ui';
import {readFileSync} from 'node:fs';
const card=loginCard({action:'/login',returnTo:'/',forgotHref:'/forgot',copy:{heading:'Login',username:'User',password:'Password',submit:'Login',or:'or',google:'Google',forgot:'Forgot',help:'Help'}});
assert.ok(card instanceof Html);assert.match(html\`<main>\${card}</main>\`.value,/<form method="post" action="\\/login">/);
assert.equal(typeof invitationCard,'function');assert.equal(typeof invitationCreateForm,'function');
assert.match(readFileSync(import.meta.resolve('@yourworkspace/auth-ui/auth.css').replace('file://',''),'utf8'),/yws-auth/);
console.log('Isolated offline auth-ui consumer passed');`);
 execFileSync('node',['verify.mjs'],{cwd:dir,stdio:'inherit'});
} finally {rmSync(dir,{recursive:true,force:true});}
