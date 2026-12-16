# Integrated identity installation kit

Each product installation gets its own **real YourSpace OIDC engine**, SQLite
database, encrypted signing keys, data/backup keys, confidential OIDC client and
named administrator. This is a separate local container shipped with the product;
it does not require the team's central YourSpace instance. Password hashing,
sessions, CSRF, invitation acceptance, recovery and mandatory administrator MFA
come from YourSpace. No alternative password implementation is included.

## Build a deployable kit

Build on a workstation with Docker and Node installed:

```sh
bash integrated-auth/build.sh /absolute/path/Ecosystem/YourSpace /tmp/identity-kit
```

Build input must contain the updated YourSpace source and its vendored auth-ui
package. The build makes the provider image, adds the identity-only entry point,
and exports `image.tar`, `manifest.json`, `image.id`, `installer.id`, `install.mjs`,
`consumer-install.mjs`, `consumer-install.sh` and this runbook. The manifest pins
the provider and one-shot installer images by immutable SHA-256
content ID. Deliver the entire output directory; installation never reads sibling
source checkouts or downloads a floating provider tag. The SDK's source archive
contains the build templates, not this generated image or installation secrets.

## Install and start

Selected product release kits include `install-integrated.sh`. Run that helper
from the product release directory; deployment requires Docker with Compose and
socket access, without a host Node installation:

```sh
./install-integrated.sh --issuer https://identity.example.com \
  --public-url https://tasks.example.com --admin-login named-owner --port 3211
```

The shell helper loads the bundled images and runs the installer once as the
host user's UID/GID with the Docker socket's group. It mounts the release at the
same absolute path inside the helper so Compose bind paths refer to real host
files. The helper has Docker CLI and Compose copied from a pinned `docker:27-cli`
image; the running identity image has neither Docker tooling nor a socket mount.
Provider and installer layers are shared inside a single `image.tar` archive.
The existing Node helpers remain available as an alternative.

Choose a dedicated identity origin reachable by both browsers and product
containers. For production terminate HTTPS with your normal reverse proxy and
forward it to the loopback port below. DNS must resolve from the product container;
`localhost` inside a container refers to that container, not the Docker host.
Only loopback issuers may use HTTP for local fixtures.

```sh
node /tmp/identity-kit/install.mjs \
  --directory /srv/my-product/identity \
  --issuer https://identity.example.com \
  --product yourtask --client-id yourtask \
  --redirect-uri https://tasks.example.com/api/v1/auth/callback \
  --logout-uri https://tasks.example.com/ \
  --admin-login named-owner --port 3211 --start
```

`--start` loads the bundled image, starts Compose, waits for health (60 seconds),
reads the actual engine-issued administrator subject and writes `bootstrap.json`.
Without it, the installer only generates configuration. `--image sha256:…`
selects an already-loaded immutable image for an isolated local test.

Use the product-facing `consumer-install.mjs` helper to start the provider and
configure the product in one operation; its supported arguments are documented in
its `--help` output. The provider installer itself does not change application
data. Native consumer settings appear in `consumer.env`:

| Product | Native mode and settings | Callback path |
| --- | --- | --- |
| YourTask | `YOURTASK_AUTH_PROVIDER=external`, `YOURTASK_OIDC_*`, `YOURTASK_BOOTSTRAP_ADMIN_SUBJECT` | `/api/v1/auth/callback` |
| YourDash | `OIDC_*`, `YOURDASH_FIRST_ADMIN_SUB` | `/auth/callback` |
| YourWiki | `YOURWIKI_AUTH_MODE=oidc`, `YOURWIKI_OIDC_*`, `CLIENT_SECRET_FILE=/run/secrets/oidc-client` | `/api/auth/yourspace/callback` |

YourWiki also needs its ordinary `config/admin.json` with the bootstrap subject
and a client secret copy readable by UID 10001, mode 0600; the product helper owns
those files. Other products explicitly receive the bootstrap subject through
their existing administrator setting. Provider `superadmin` is not silently
interpreted as a product role. Product authorization remains the product's job.

## First use and invitations

Read `identity/secrets/bootstrap-password` on the deployment host and sign in at
the issuer's `/identity/admin`. The named provider administrator must enroll a
TOTP authenticator on first sign-in and retain the recovery codes. Invitation
creation and revocation require that administrator's session and CSRF token.
The form uses the shared `@yourworkspace/auth-ui` renderer.
Public sign-in and invitation pages name the installed YourTask, YourWiki or
YourDash product and omit central YourSpace's multi-product and Google copy.
Normal central YourSpace deployments retain their existing interface.

Create an expiring invitation (1–90 days, 1–500 uses). Send the resulting URL
through your chosen channel. Invitees register with a login and password and get
the provider's `member` role. Invitation acceptance is enforced by YourSpace;
there is no public unrestricted registration. After acceptance `/account` works,
and the local administrator page links to the product. Directory, import,
service-key, external-API and Google integration routes return 404 on this kit.
Account security, login, reset and OIDC routes remain available. No SMTP is
configured by this kit, so email recovery is unavailable until configured by an
operator; retained recovery codes remain necessary.

## Persistence, updates and restart

The Compose project name derives from product and absolute installation directory
to isolate two installations with the same basename. `identity-data` contains the
SQLite database, encrypted signing keys and `bootstrap.json`; `identity-backups`
is separate. Generated bind paths are absolute, so the file works with an explicit
`-f` from any working directory. Start this Compose project separately from the
product's project. Do not merge files while assuming their volume names are global.

```sh
docker compose --project-directory /srv/my-product/identity \
  -f /srv/my-product/identity/compose.yaml ps
```

Rerunning the same installer preserves admin credentials, data keys and client
secret. Restart preserves the administrator subject, signing key and client
credential. Callback/logout changes are validated by the engine and updated
without rotating the configured secret. Changing issuer, product, client ID or
bootstrap login in an existing installation is rejected. For relocation, migrate
the named volumes and secrets deliberately; changing the directory changes the
default Compose project name. Never use `docker compose down -v` on live data.

Keep `secrets/` owner-only (0700). Its individual files bound into the unprivileged
container are 0644 inside that protected parent; the exported raw client secret,
bootstrap password and consumer env are 0600. These generated artifacts must not
enter source control or public static directories. A read-only filesystem, dropped
capabilities and the existing UID 10002 runtime apply to the identity container.

Back up the identity database and retain data/backup keys separately. The engine's
existing backup commands work with this Compose service:

```sh
docker compose -f /srv/my-product/identity/compose.yaml exec -T identity node src/cli.ts backup
docker compose -f /srv/my-product/identity/compose.yaml exec -T identity node src/cli.ts backup-verify
```

Automate the first command on the deployment host; this kit does not silently
schedule a backup daemon. Existing database migrations take an encrypted
pre-migration backup. Test restore before replacing or deleting any volume.
