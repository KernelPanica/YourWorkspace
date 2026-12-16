// Runs inside the real YourSpace image; authentication stays in its audited engine.
import {readFileSync, writeFileSync} from 'node:fs';
import {configFromEnv} from '/app/src/config.ts';
import {openForService} from '/app/src/open.ts';
import {Accounts} from '/app/src/auth/accounts.ts';
import {Oidc} from '/app/src/oidc/provider.ts';
import {sha256, form} from '/app/src/http.ts';
import {transaction} from '/app/src/db.ts';
import {buildApp} from '/app/src/app.ts';
import {html, page, csrfField} from '/app/src/pages/html.ts';
import {invitationCreateForm} from '@yourworkspace/auth-ui';

const installation=JSON.parse(readFileSync('/run/secrets/installation','utf8'));
const config=configFromEnv();
const {db,cipher}=openForService(config);
const accounts=new Accounts(db,{origin:config.publicUrl});
const oidc=new Oidc(db,accounts,{issuer:config.publicUrl,fallbackEmailDomain:config.fallbackEmailDomain});
let admin=db.prepare('SELECT * FROM users WHERE username=? COLLATE NOCASE').get(installation.adminLogin);
if(!db.prepare('SELECT 1 FROM users LIMIT 1').get()){
  await accounts.bootstrap({username:installation.adminLogin,password:installation.adminPassword,displayName:installation.adminLogin});
  admin=db.prepare('SELECT * FROM users WHERE username=? COLLATE NOCASE').get(installation.adminLogin);
}
if(!admin||admin.role!=='superadmin'||!admin.active||admin.erased_at)throw new Error('Configured bootstrap administrator is absent or disabled; refusing to replace accounts');
const wanted=installation.client;
const existing=oidc.client(wanted.id);
// Validate through the engine, preserve the installation's confidential secret on
// restarts and redirect changes. The engine normally rotates it on every add.
if(!existing||existing.name!==wanted.name||existing.secret_hash!==sha256(wanted.secret)||JSON.stringify(existing.redirectUris)!==JSON.stringify(wanted.redirectUris)||JSON.stringify(existing.postLogoutRedirectUris)!==JSON.stringify(wanted.postLogoutRedirectUris)){
  transaction(db,()=>{
    oidc.addClient(wanted);
    db.prepare('UPDATE oidc_clients SET secret_hash=? WHERE id=?').run(sha256(wanted.secret),wanted.id);
  });
}
oidc.keys.current();
writeFileSync('/data/bootstrap.json',JSON.stringify({subject:admin.id,username:admin.username,issuer:config.publicUrl})+'\n',{mode:0o644});
const integratedProductName={yourdash:'YourDash',yourtask:'YourTask',yourwiki:'YourWiki'}[installation.product];
if(!integratedProductName)throw new Error('Invalid installation product');
const app=buildApp({db,cipher,publicUrl:config.publicUrl,sessionHours:config.sessionHours,idleMinutes:config.idleMinutes,products:[],integratedProductName,trustProxy:process.env.YOURSPACE_TRUST_PROXY==='1'});
const discovery=app.ctx.oidc.discovery.bind(app.ctx.oidc);
app.ctx.oidc.discovery=()=>({...discovery(),grant_types_supported:['authorization_code','refresh_token'],scopes_supported:['openid','profile','email','groups']});
app.addHook('preHandler',async(request,reply)=>{
  if(request.url.split('?')[0]==='/oauth/token'&&!['authorization_code','refresh_token'].includes(form(request).grant_type))return reply.code(400).send({error:'unsupported_grant_type'});
});
// This installation serves identity only. Directory, import, Google integration,
// service keys and cross-product delegation endpoints stay inaccessible.
app.addHook('onRequest',async(request,reply)=>{
  const path=new URL(request.url,config.publicUrl).pathname;
  if(path==='/')return reply.redirect(app.ctx.session(request)?.user.role==='superadmin'?'/identity/admin':'/account');
  if(/^\/people\/[^/]+$/.test(path)&&request.method==='GET')return reply.redirect('/account');
  const allowed=/^\/(?:identity\/admin(?:\/revoke)?|login(?:\/second-factor)?|account(?:\/[^?]*)?|invite\/[^/]+|forgot-password|reset-password|logout|language|static\/[^?]+|health|\.well-known\/openid-configuration|oauth\/(?:authorize|token|jwks|userinfo|logout|introspect))$/.test(path);
  if(!allowed)return reply.code(404).send({code:'NOT_FOUND'});
});
function render(nav,invite){
  const invitations=db.prepare('SELECT id,uses,max_uses,expires_at,revoked FROM invitations ORDER BY created_at DESC LIMIT 100').all();
  return page('Локальные аккаунты',html`<div class="card"><h1>Локальные аккаунты</h1>${invite?html`<p><input readonly aria-label="Ссылка-приглашение" value="${invite}"></p>`:''}${invitationCreateForm({action:'/identity/admin',csrf:nav.csrf,copy:{help:'По ссылке человек получает роль «Участник». Права в продукте назначаются отдельно.',days:'Действует дней',maxUses:'Сколько раз',submit:'Создать ссылку'}})}<ul>${invitations.map(i=>html`<li>${i.uses} / ${i.max_uses} · ${new Date(i.expires_at).toISOString().slice(0,10)} ${i.revoked?'Отозвано':html`<form method="post" action="/identity/admin/revoke">${csrfField(nav)}<input type="hidden" name="id" value="${i.id}"><button>Отозвать</button></form>`}</li>`)}</ul><p><a href="${installation.productUrl}">Перейти в продукт</a> · <a href="/account">Аккаунт и безопасность</a></p></div>`,{nav});
}
app.get('/identity/admin',async(request,reply)=>{
  const ok=app.ctx.require(request,reply,{role:'superadmin'});if(!ok)return;
  return reply.type('text/html').send(render(ok.nav));
});
app.post('/identity/admin',async(request,reply)=>{
  const ok=app.ctx.require(request,reply,{role:'superadmin',post:true});if(!ok)return;
  const input=form(request);
  const invite=accounts.createInvitation(ok.session.user,{days:Number(input.days),maxUses:Number(input.maxUses)});
  return reply.type('text/html').send(render(ok.nav,invite.url));
});
app.post('/identity/admin/revoke',async(request,reply)=>{
  const ok=app.ctx.require(request,reply,{role:'superadmin',post:true});if(!ok)return;
  accounts.revokeInvitation(ok.session.user.id,form(request).id);
  return reply.redirect('/identity/admin',303);
});
await app.listen({host:config.host,port:config.port});
console.log(`Integrated identity ready at ${config.publicUrl}`);
const stop=async()=>{await app.close();db.close();process.exit(0);};
process.once('SIGTERM',()=>void stop());process.once('SIGINT',()=>void stop());
