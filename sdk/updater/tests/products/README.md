# Isolated standalone image fixtures

Generate a fresh fixture directory with Node.js:

```sh
node sdk/updater/tests/products/generate.mjs yourwiki /tmp/wiki-fixture
cd /tmp/wiki-fixture
export YWS_IMAGE_REF=local/test-yourwiki:before
# Wiki alone needs one bootstrap before its first start:
docker compose -p my-disposable-test -f compose.yaml -f updater-image.json run --rm --no-deps yourwiki init-oidc /fixture-admin.json
docker compose -p my-disposable-test -f compose.yaml -f updater-image.json up -d --wait --pull never yourwiki
docker compose -p my-disposable-test -f compose.yaml -f updater-image.json down -v
```

Supported product names are `yourspace`, `yourtask`, `yourwiki`, and `yourdash`; use the product name as the service. Start with a unique project name and empty directory. The fixtures use integrated storage and synthetic settings. Wiki disables login and binds a synthetic administrator at initialization. Dash starts a local discovery stub inside its container; it supports discovery only, not login. These fixtures are disposable and must not be used for production. The named data volume is preserved across container recreation until `down -v`.
