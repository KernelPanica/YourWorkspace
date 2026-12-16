# Per-product Docker updater template

This opt-in template updates one administrator-selected installation from a
signed Git release tag. It pulls a prebuilt image by digest, preserves the exact
build profile, and recreates only the configured product services already
running. It does not build source, run migrations, edit environment settings,
replace Compose files, remove volumes, or start inactive maintenance services.

## Standalone product kits

YourSpace, YourTask and YourWiki include a copy of `setup-updater.sh`. With the product already running in its installation directory, configure the trusted release source:

```sh
./setup-updater.sh "$RELEASE_REPOSITORY" "$RELEASE_FINGERPRINT" "$PUBLIC_KEY_FILE" "$UPDATER_IMAGE"
docker compose run --rm updater check
docker compose run --rm updater update
```

The helper discovers the product, running image profile, Compose project and active Compose files. It imports the supplied public key in a temporary container and exports the pinned key to the installation. Setup retains existing settings and records the image override as the last Compose file used by future starts. Repeat setup with the same arguments to reuse the installation. For a test Git repository use an absolute path inside the kit. The public key file can reside elsewhere.

## Installation contract

Requirements: a Docker Engine socket and Docker Compose v2 with `up --wait`.
The included image supplies Node.js 24, Git, GPG, flock and Docker/Compose clients. Build
from this directory (`docker build -t local/product-updater .`) or use the
published `ghcr.io/<sdk-owner>/yourworkspace-updater:<sdk-release-tag>` image.
Pin its digest when provisioning the installation.

Create `updater-image.json` next to your existing Compose file before enabling
the updater:

```json
{"services": {}}
```

Include this file **last in every ordinary Compose invocation**, including
starts, restarts that recreate containers, and updates. For example:

```sh
docker compose -f compose.yaml -f updater-image.json up -d
```

Alternatively configure `COMPOSE_FILE=compose.yaml:updater-image.json` in the
installation `.env` on Linux. An image override is only persistent when ordinary
operations also load it. Keep the override dedicated to image references; the
updater replaces it atomically after confirmation and preserves its permissions and ownership.
Do not bind-mount this file individually into the updater: mount its containing
installation directory so the atomic replacement updates the host file.

The following `updater.json` is a concrete configuration for an installation
located at `/srv/yourtask` (replace repository and signing fingerprint):

```json
{
  "product": "yourtask",
  "services": ["yourtask"],
  "build_profile": "olive.adaptive.integrated",
  "repository": "https://github.com/acme/yourtask.git",
  "trusted_signers": ["0123456789ABCDEF0123456789ABCDEF01234567"],
  "compose_files": ["/srv/yourtask/compose.yaml", "/srv/yourtask/updater-image.json"],
  "project_directory": "/srv/yourtask",
  "override_file": "/srv/yourtask/updater-image.json",
  "release_tag_prefix": "v"
}
```

`release_tag_prefix` is optional and defaults to `v`. All other fields are
required. Paths are absolute and refer to the same host/container locations.
Repository supports HTTPS, SSH, Git protocol, or an explicitly trusted absolute
local path. Network repositories are preferable; SSH needs your separately
provisioned SSH authentication and known-hosts configuration. Full OpenPGP
fingerprints are pinned independently of Git remote ownership. Obtain public
keys and fingerprints through your trusted release channel.

Export the release public keys to `/srv/release-trust/signers.asc`. Only public
keys belong here. The updater copies public keyrings or imports `*.asc` exports
into a temporary writable GPG home; the mounted trust directory remains read
only and private signing keys are unnecessary.

Example opt-in Compose service (adjust image and installation path):

```yaml
services:
  updater:
    image: ghcr.io/acme/yourworkspace-updater:v1.6.0
    profiles: [maintenance]
    environment:
      UPDATER_CONFIG: /srv/yourtask/updater.json
      GNUPGHOME: /trust
    volumes:
      - /var/run/docker.sock:/var/run/docker.sock
      - /srv/yourtask:/srv/yourtask
      - /srv/release-trust:/trust:ro
    stdin_open: true
    tty: true
```

The socket grants the updater Docker administration access. Enable this service
only where the administrator authorizes deployment. Mount the installation at
its identical absolute host path so Compose bind-mount paths remain correct.
Do not set a conflicting Compose project name in the updater environment. All
Compose files used by the running installation must appear in `compose_files`
in their normal order. Custom CLI project-name overrides are unsupported; use
a consistent top-level Compose `name` or the project directory name.

Check available updates without changing the installation or prompting:

```sh
docker compose run --rm updater check
docker compose run --rm updater check --config /srv/yourtask/updater.json v0.3.2
```

The check verifies release signatures and shows all intervening changes, required
actions, and missing settings. It never pulls images, writes installation files,
or recreates services. Missing settings are reported for manual configuration.

Run interactively:

```sh
docker compose run --rm updater update
# Or choose an explicit signed tag/config:
docker compose run --rm updater update --config /srv/yourtask/updater.json v0.3.2
# Host alternative, with Node.js 24, Git, GPG, flock and Compose installed:
GNUPGHOME=/srv/release-trust ./update --config /srv/yourtask/updater.json v0.3.2
```

Without a tag, the updater chooses the numerically greatest stable
`<prefix>MAJOR.MINOR.PATCH` tag advertised by the configured repository; it then
verifies that exact tag. Prereleases are excluded. An invalid or untrusted
highest tag stops the update, with no silent fallback to an older release.
An explicit stable signed tag can be selected deliberately. Downgrades and
prerelease/build-metadata tags require a separate manual deployment. Git fetch and signature
verification happen in temporary storage; before confirmation the installation
and Docker daemon are only read. Review installed/target image references,
changes, settings and `needs_input` flags, then type the exact confirmation
phrase. All stable releases newer than the running image version through the
target are fetched and signature-verified, in numeric order. Their changes and
required settings are cumulative: skipping an intermediate release never skips
its required configuration or review actions. An invalid or unsigned intermediate
release stops deployment. No prompt appears when the target release digest is
already running. Noninteractive EOF cancels with a nonzero exit status.

## Signed release contract

Commit a manifest under `releases/<product>/<build_profile>.json`, then create
and publish an OpenPGP-signed annotated Git tag for that commit. Multiple profile
manifests can share the same tag. For one-profile repositories,
`releases/<product>.json` is also supported as a fallback; profile equality is
still enforced. A present but invalid profile-specific manifest is refused.
The manifest version must equal the fetched tag exactly.

For example, `releases/yourtask/olive.adaptive.integrated.json` at tag `v0.3.2`:

```json
{
  "schema_version": 1,
  "product": "yourtask",
  "version": "v0.3.2",
  "build_profile": "olive.adaptive.integrated",
  "image": "ghcr.io/acme/yourtask@sha256:aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
  "changes": [
    {"description": "Fix task search results", "needs_input": false},
    {"description": "Review the public URL before updating", "needs_input": true}
  ],
  "settings": [
    {"name": "PUBLIC_URL", "description": "Public installation URL", "needs_input": true}
  ],
  "migrations": []
}
```

Replace the illustrative digest with the published, immutable image digest.
Publish using your existing trusted signing setup, for example:

```sh
git add releases/yourtask/olive.adaptive.integrated.json
git commit -m 'Release yourtask v0.3.2'
git tag -s v0.3.2 -m 'yourtask v0.3.2'
git push origin HEAD refs/tags/v0.3.2
```

`changes` is a nonempty array of `{description, needs_input}` objects, not a
string. Every change is displayed. The confirmation acknowledges manual review
of changes requiring input. `settings` contains only existing environment
setting declarations with `{name, description, needs_input}` and an optional
`default_description` (nonempty public text, at most 500 characters). This field
explains the product default for review only; never put secrets in signed
manifest text. The updater displays it without resolving or changing defaults. A required setting
must already resolve to a nonempty value in **each running selected service**;
values are never displayed or requested through the updater. If missing, edit
your existing configuration manually and rerun. File edits, new secret files,
automatic defaults, migrations, and other setting types are unsupported and
refused. `migrations` must be empty. Additional manifest fields are refused.

## Build and product scope

Both the currently running image and the target image must carry
`io.ecosystem.build-profile` equal to `build_profile`. That identity must encode
all immutable build options, including branding palette, authentication modes,
and storage adapters. Custom builds use their own exact stable identity, e.g.
`acme.adaptive.integrated`; administrators must publish a matching digest and
manifest for that identity. The updater never substitutes a standard image for
a custom build. Legacy images without the label need a separately reviewed
initial deployment of a correctly labelled image. Both images must also carry
`org.opencontainers.image.version` equal to their exact stable signed release tag
(including the configured tag prefix). Missing or malformed installed versions
are refused because the updater cannot safely determine intermediate requirements.
The pulled target image version must equal the selected signed tag. A version
match with a different running digest is refused for manual investigation.

`services` must include every product-owned consumer of the shared image,
including inactive backups or maintenance services. All listed services must
currently resolve to one common image. A nonlisted service referencing that
image blocks the update. Different-image products require a product-specific
updater. The persistent override updates all listed image references while
`up --no-deps --no-build --pull never` selects only the services running before
review. Unrelated services, databases, secrets, environment settings, bind
mounts, and named volumes retain their existing Compose definitions.

After confirmation a Linux directory lock serializes cooperating updater
processes. Configuration/container identities are rechecked before and after
the pull. A mismatch stops the update. Operators must avoid concurrent manual
deployments/configuration edits; the lock coordinates this updater, not other
administrative tools. An already running exact release digest is a no-op, checked before confirmation.

Compose waits up to 120 seconds for healthy services when healthchecks exist;
without a healthcheck it only verifies running state. If deployment/readiness
fails, the command fails and the target digest remains persisted. Before changing the override, the updater atomically records
`<override_file>.recovery.json` with private permissions. It contains previous
image refs, IDs and repository digests, the previous dedicated image override,
target, running service names, and a `rollback_override` using the previous
immutable image digest (or local image ID). It contains no environment values.
The refusal includes commands to inspect logs and retry readiness. After fixing
the cause, rerun the printed Compose command. To restore previous images, copy
the recovery record's `rollback_override` object into the configured override
file and run that same command with `--pull never`; retain the old images locally.
Only do this after assessing application/data compatibility. There is no
automatic rollback. The recovery file is replaced on the next deployment, so
retain a copy when investigating an earlier failure. No data migration or
volume deletion is performed. Keep normal backups before operating deployments.

## Verification

```sh
node --test updater/tests/*.test.mjs
node --check updater/updater.mjs
```

Run these from the SDK repository root. Tests use temporary local Git repos and
OpenPGP keys plus a fake Docker command boundary; they never connect to a real
Docker daemon. Signed-tag integration requires Git/GPG and permission to create
temporary GPG agent sockets. Test coverage includes trusted/untrusted/unsigned
tags, exact custom-profile matching, numeric semver selection, cancellation,
missing settings, concurrent configuration changes, apply locking, image
consumer scope, persistent overrides, inactive services and no-op updates.
