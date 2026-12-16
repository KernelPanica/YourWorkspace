# @yourworkspace/auth-ui

Framework-independent server HTML for the integrated authorization service:
`loginCard`, `invitationCard`, `invitationCreateForm`, and `authNotice`.
Every renderer returns `Html` from `@yourworkspace/core`, so a host can embed it
in its existing escaped page template without a second trust boundary.

Install both packaged `core` and `auth-ui` archives from the SDK release. No
React runtime, browser bundle, CDN or network access is required. Optional
`@yourworkspace/auth-ui/auth.css` styles a `.yws-auth` wrapper; YourSpace uses
its existing styles. Pass all copy as translated strings from the host catalog.
See `examples/integrated-auth.ts` in the SDK distribution.

The host owns routes, passwords, sessions, MFA, cookies, invitation expiry and
usage checks, authorization, CSRF, rate limits and redirect validation. These
renderers provide no authentication backend and never assign roles. `returnTo`
is an escaped hidden value, not a validated redirect: validate it on the server.
Form actions and navigation must be local absolute paths. Optional `csrf`
adds the host's token; YourSpace's public login/registration use its existing
same-origin protection, and authenticated invitation creation passes its CSRF
token. Credentials are never repopulated after an error.

Invitation states use the same template: show a valid landing/registration form,
pass `error` and non-sensitive `values` on validation failure, or `invalid: true`
for expired, revoked or exhausted links. The host chooses HTTP status (e.g. 410).
Google is optional; MFA continues through the host's second-factor flow.
