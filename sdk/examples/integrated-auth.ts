import {html} from '@yourworkspace/core';
import {loginCard,invitationCard,invitationCreateForm} from '@yourworkspace/auth-ui';

// The service owns authentication, CSRF and safe redirect validation.
// Load auth.css locally and wrap these fragments in your existing page shell.
export const login = html`<main class="yws-auth">${loginCard({
  action:'/login',returnTo:'/',forgotHref:'/forgot-password',
  copy:{heading:'Sign in',username:'Username',password:'Password',submit:'Sign in',or:'or',google:'Continue with Google',forgot:'Forgot password?',help:'Use your team account.'}
})}</main>`;

export const invitation = invitationCard({
  action:'/invite/server-validated-token',loginHref:'/login',
  copy:{heading:'Join your team',description:'Your administrator invited you.',username:'Username',displayName:'Display name',email:'Recovery email',password:'Password (at least 12 characters)',confirmation:'Repeat password',submit:'Create account',invalidHeading:'Invitation unavailable',invalidMessage:'Ask your administrator for a new invitation.',back:'Back to sign in'}
});

// Render only after checking administrator permissions and issuing a CSRF token.
export function adminInvitation(csrf:string) {
  return invitationCreateForm({action:'/admin/invitations',csrf,
    copy:{help:'New accounts receive the member role.',days:'Valid for days',maxUses:'Maximum uses',submit:'Create invitation'}});
}
