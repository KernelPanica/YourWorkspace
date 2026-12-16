import {html, type Html} from '@yourworkspace/core';

/** All copy comes from the host's locale catalog. These templates never authenticate users. */
export interface LoginCopy {
  heading:string; username:string; password:string; submit:string;
  or:string; google:string; forgot:string; help:string;
}
export interface LoginOptions {
  copy:LoginCopy; action:string; returnTo:string; forgotHref:string;
  eyebrow?:string; googleHref?:string; username?:string; error?:string; info?:string; csrf?:string;
}
/** Only same-origin relative routes are accepted for actions and navigation. */
function route(value:string):string {
  if(!value.startsWith('/') || value.startsWith('//') || /[\\\u0000-\u0020\u007f]/.test(value)) throw new TypeError('Expected a local absolute path');
  return value;
}
function csrfField(csrf?:string):Html {
  return html`${csrf===undefined?'':html`<input type="hidden" name="csrf" value="${csrf}">`}`;
}
export function authNotice(text?:string,kind:'info'|'error'|'ok'='info'):Html {
  return html`${text?html`<p class="notice ${kind}" role="${kind==='error'?'alert':'status'}"><span class="notice-icon" aria-hidden="true">${{info:'i',error:'!',ok:'✓'}[kind]}</span><span>${text}</span></p>`:''}`;
}
export function loginCard(options:LoginOptions):Html {
  const {copy:c}=options;
  return html`<div class="card"><div>${options.eyebrow?html`<p class="eyebrow">${options.eyebrow}</p>`:''}<h1>${c.heading}</h1></div>${authNotice(options.info)}
<form method="post" action="${route(options.action)}">${csrfField(options.csrf)}<input type="hidden" name="return" value="${options.returnTo}">
<label>${c.username}<input name="username" autocomplete="username" required maxlength="64" value="${options.username??''}" autofocus></label>
<label>${c.password}<input name="password" type="password" autocomplete="current-password" required maxlength="1024"></label>
${authNotice(options.error,'error')}<button class="primary">${c.submit}</button></form>
${options.googleHref?html`<p class="or">${c.or}</p><a class="button" href="${route(options.googleHref)}">${c.google}</a>`:''}
<p><a href="${route(options.forgotHref)}">${c.forgot}</a></p>
<p class="muted small">${c.help}</p></div>`;
}
export interface InvitationCopy {
  heading:string; description:string; username:string; displayName:string; email:string;
  password:string; confirmation:string; submit:string; invalidHeading:string; invalidMessage:string; back:string;
}
export interface InvitationOptions {
  copy:InvitationCopy; action:string; loginHref:string; invalid?:boolean; error?:string; csrf?:string;
  values?:{username?:string;displayName?:string;email?:string};
}
/** Registration credentials are never redisplayed. The host checks expiry, uses, role and CSRF. */
export function invitationCard(options:InvitationOptions):Html {
  const {copy:c}=options;
  if(options.invalid)return html`<div class="card"><h1>${c.invalidHeading}</h1>${authNotice(c.invalidMessage,'error')}<p><a href="${route(options.loginHref)}">${c.back}</a></p></div>`;
  return html`<div class="card"><h1>${c.heading}</h1><p>${c.description}</p>
<form method="post" action="${route(options.action)}">${csrfField(options.csrf)}
<label>${c.username}<input name="username" required maxlength="64" pattern="[A-Za-z0-9][A-Za-z0-9._\\-]{1,63}" autocomplete="username" value="${options.values?.username??''}"></label>
<label>${c.displayName}<input name="displayName" maxlength="100" autocomplete="name" value="${options.values?.displayName??''}"></label>
<label>${c.email}<input name="email" type="email" maxlength="320" autocomplete="email" value="${options.values?.email??''}"></label>
<label>${c.password}<input name="password" type="password" minlength="12" maxlength="1024" required autocomplete="new-password"></label>
<label>${c.confirmation}<input name="confirmation" type="password" minlength="12" maxlength="1024" required autocomplete="new-password"></label>
${authNotice(options.error,'error')}<button class="primary">${c.submit}</button></form></div>`;
}
export interface InvitationCreateOptions {
  action:string; csrf:string; copy:{help:string;days:string;maxUses:string;submit:string};
}
/** Invitation issuance stays an authenticated, CSRF-protected host operation. */
export function invitationCreateForm(options:InvitationCreateOptions):Html {
  const {copy:c}=options;
  return html`<form method="post" action="${route(options.action)}" class="card">${csrfField(options.csrf)}<p class="muted small">${c.help}</p><div class="row">
<label>${c.days}<input name="days" type="number" min="1" max="90" value="7" required></label><label>${c.maxUses}<input name="maxUses" type="number" min="1" max="500" value="1" required></label></div><button class="primary">${c.submit}</button></form>`;
}
