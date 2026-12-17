# Publishing the updater image

For GitHub Release archives, use the [GitHub updater setup](../updater/README.md). The updater checks the release commit, metadata digests, SHA256SUMS and the downloaded archive before Docker loads it. Signed Git publication remains available separately.

The SDK's existing `sdk.yml` verifies a `v*` tag and creates a draft SDK release. After reviewing that draft and its verification run, publish the GitHub release. The `Publish updater image` workflow builds `updater/` from that release tag, pushes `ghcr.io/<lowercase-sdk-owner>/yourworkspace-updater:<tag>`, and signs its digest using GitHub Actions OIDC and Sigstore cosign. The tag must match the SDK version in `package.json` and be a Docker-compatible version tag (for example `v1.6.0`). The workflow requires Actions permission to write packages and request an OIDC token; GHCR package visibility and access must allow deployments to pull it.

Use the immutable digest from the workflow's build output in deployments. Before trusting an image, verify its signature against the SDK repository and this workflow's identity, replacing the owner, repository, tag and digest below with the actual values:

```sh
cosign verify \
  --certificate-identity-regexp '^https://github\.com/OWNER/REPOSITORY/\.github/workflows/publish-updater\.yml@refs/tags/v1\.6\.0$' \
  --certificate-oidc-issuer 'https://token.actions.githubusercontent.com' \
  ghcr.io/owner/yourworkspace-updater@sha256:DIGEST
```

Replace the identity expression with the expected repository and exact release tag; the example is a template, not a literal trusted identity. A successful image push followed by a failed signing step leaves an unsigned image: treat publication as failed and do not deploy it. Re-run the workflow after resolving the error. Protect release tags and the publishing workflow because their maintainers can publish signed images.

## Product releases

Each product release needs a prebuilt product image for every supported installation profile. Build and push each image from its product repository, record its immutable registry digest, and confirm the image's `io.ecosystem.build-profile` label exactly matches the profile declared in the signed release manifest and installation configuration. The generated product build workflow also sets `org.opencontainers.image.version` to the release tag. The updater uses that label on the running image as the starting point for the cumulative changelog. Keep the signed stable release tags and their profile manifests available between upgrades. Default profiles are `olive.adaptive.integrated` for Task, `olive.adaptive` for Space and Dash, and `olive.adaptive.integrated.local.api` for Wiki. Custom profiles require their own prebuilt image and matching label; an updater does not build one from source. Wiki provider profiles may include commas and must be preserved exactly.

The updater reads release metadata from a **signed Git tag**, not from a GitHub Release asset. Until a trusted product publishing workflow is configured, an authorized product maintainer can publish manually in the product repository:

1. Build and push the profile-specific image, obtain its registry digest, and check its profile label. Publish separate manifests/tags for separately built profiles as appropriate to the repository's release strategy.
2. Download the profile-specific candidate artifact and commit it at `releases/<product>/<profile>.json`. For example, `releases/yourtask/olive.adaptive.integrated.json` can contain the following, substituting the actual digest, version, changes and required settings:

   ```json
   {
     "schema_version": 1,
     "product": "yourtask",
     "version": "v0.3.2",
     "build_profile": "olive.adaptive.integrated",
     "image": "ghcr.io/owner/yourtask@sha256:0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef",
     "changes": [{"description": "Fix search", "needs_input": false}],
     "settings": [{"name": "SITE_URL", "description": "Public URL", "needs_input": true}],
     "migrations": []
   }
   ```

3. Commit the manifest, create an annotated OpenPGP-signed tag whose name equals the manifest version (`git tag -s v0.3.2 -m 'v0.3.2'`), and verify it locally (`git verify-tag v0.3.2`). Push the commit and that specific tag to the configured GitHub repository. The signing key's full fingerprint must already be in the installation's `trusted_signers`, and its public key must be available to the updater's GnuPG keyring. Creating a GitHub Release for the same tag is optional for the updater.

The updater fetches the tag from the configured repository, verifies the tag signature, and reads `releases/<product>/<profile>.json` from the signed commit (falling back to `releases/<product>.json` for older releases). It rejects a version or profile mismatch, mutable image references, unsupported manifest fields and any non-empty `migrations`. `changes` must be nonempty; `settings` lists environment variables and `needs_input: true` requires a nonempty existing value. Releases requiring migrations need a product-specific updater.

## Building product candidates on GitHub

Each product repository contains a manually dispatched **Build product release candidate** workflow. Select the commit/ref in GitHub Actions, the release version, palette and color mode, and only the cache or storage options supported by that product. Enter `changes` and `settings` as JSON arrays matching the example above (`settings` can be `[]`). The workflow validates inputs, checks out the selected immutable `github.sha`, builds one profile, and pushes a uniquely tagged GHCR image. Its downloadable artifact contains `releases/<product>/<profile>.json` with the resulting immutable digest. The image is a candidate: a maintainer must review the artifact, image, source commit, and settings, then commit the manifest and sign/push the release tag as described above. The build workflow does not sign a release or publish its manifest.

For several profiles of one release, run the workflow once per profile from the same intended source commit and include all reviewed manifests in the signed release commit. Keep the image tag or digest accessible to deployment hosts; configure GHCR package permissions and visibility separately. Workflows are standalone in each product repository. Regenerate them from the shared checkout with `node shared-sdk/scripts/generate-product-workflows.mjs` from the Ecosystem directory; copy the generated workflow to the corresponding GitHub repository if these checkouts are separate.

When dispatching a product build, declare migrations explicitly as a JSON list. Enter `[]` after reviewing the release for database or storage changes. A nonempty list is preserved in the candidate manifest and directs the administrator to the product-specific upgrade procedure.
