import assert from 'node:assert/strict';
import {test} from 'node:test';
import {Html,html} from '../../packages/core/dist/index.js';
import {loginCard,invitationCard,invitationCreateForm} from '../../packages/auth-ui/dist/index.js';
const copy={heading:'Sign in',username:'Username',password:'Password',submit:'Continue',or:'or',google:'Google',forgot:'Forgot password?',help:'Use your account'};
const invitationCopy={...copy,description:'An invitation',displayName:'Name',email:'Email',confirmation:'Repeat password',invalidHeading:'Expired',invalidMessage:'Ask for a new invitation',back:'Back'};
test('login composes with core HTML, escapes dynamic state and preserves the login contract',()=>{
 const card=loginCard({copy,action:'/login',returnTo:'/oidc/authorize?a=1&b=2',forgotHref:'/forgot',googleHref:'/google?return=%2F',username:'"><script>alert(1)</script>',error:'<error>',csrf:'secret"'});
 assert.ok(card instanceof Html);assert.match(html`<main>${card}</main>`.value,/<main><div class="card">/);
 assert.doesNotMatch(card.value,/<script>/);assert.match(card.value,/&lt;script&gt;/);assert.match(card.value,/role="alert"/);
 assert.match(card.value,/name="return" value="\/oidc\/authorize\?a=1&amp;b=2"/);
 assert.match(card.value,/autocomplete="current-password"/);assert.match(card.value,/name="csrf" value="secret&quot;"/);
 assert.doesNotMatch(loginCard({copy,action:'/login',returnTo:'/',forgotHref:'/forgot'}).value,/class="or"|name="csrf"/);
});
test('invitation preserves validation and never redisplays password values',()=>{
 const card=invitationCard({copy:invitationCopy,action:'/invite/token',loginHref:'/login',values:{username:'<img>',email:'a"@b.test',password:'DO-NOT-RENDER'}}).value;
 assert.match(card,/pattern="\[A-Za-z0-9\]/);assert.match(card,/minlength="12"/);assert.match(card,/&lt;img&gt;/);assert.match(card,/a&quot;@b.test/);assert.doesNotMatch(card,/DO-NOT-RENDER/);
 const invalid=invitationCard({copy:invitationCopy,action:'/invite/token',loginHref:'/login',invalid:true}).value;
 assert.match(invalid,/Expired/);assert.doesNotMatch(invalid,/<form|name="password"/);
});
test('actions and links reject external URLs and unsafe local paths',()=>{
 for(const action of ['https://evil.test','//evil.test','/\\evil.test','/\nevil.test','javascript:alert(1)']) {
  assert.throws(()=>loginCard({copy,action,returnTo:'/',forgotHref:'/forgot'}),TypeError);
 }
 assert.throws(()=>loginCard({copy,action:'/login',returnTo:'/',forgotHref:'javascript:alert(1)'}),TypeError);
});
test('admin invitation form carries CSRF and member-only host copy',()=>{
 const result=invitationCreateForm({action:'/admin/invitations',csrf:'<token>',copy:{help:'Members only',days:'Days',maxUses:'Uses',submit:'Create'}}).value;
 assert.match(result,/name="csrf" value="&lt;token&gt;"/);assert.match(result,/max="90"/);assert.match(result,/max="500"/);assert.doesNotMatch(result,/name="role"/);
});
