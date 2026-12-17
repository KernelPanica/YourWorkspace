#!/usr/bin/env bash
# Run only against an isolated Docker engine. Requires gh with read access to private releases.
set -euo pipefail
umask 077
root=$(cd "$(dirname "$0")/.." && pwd)
product=${1:?lowercase product}
case "$product" in
  yourdash) repo=YourDash; data=/var/lib/yourdash ;;
  yourtask) repo=YourTask; data=/data ;;
  yourspace) repo=YourSpace; data=/data ;;
  yourwiki) repo=yourwiki; data=/data ;;
  *) exit 2 ;;
esac
image=${UPDATER_IMAGE:-local/yws-updater:archive}
tmp=$(mktemp -d)
export COMPOSE_PROJECT_NAME="yws-test-${product}-$(basename "$tmp" | tr -dc a-z0-9)"
unset COMPOSE_FILE YWS_IMAGE_REF
old="local/$COMPOSE_PROJECT_NAME:before"
cleanup(){
  if [ -f "$tmp/site/compose.yaml" ]; then
    (cd "$tmp/site" && docker compose down -v --remove-orphans) || true
  fi
  docker image rm "$old" >/dev/null 2>&1 || true
  rm -rf "$tmp"
}
trap cleanup EXIT
tag=$(gh api "repos/KernelPanica/$repo/releases/latest" --jq .tag_name)
[[ $tag =~ ^build-[0-9a-f]{12}-[0-9]+-[0-9]+$ ]]
ref="ghcr.io/kernelpanica/$product:$tag-standalone"
if ! docker image inspect "$ref" >/dev/null 2>&1;then
  (cd "$tmp";file="$product-standalone.tar.gz"
   gh release download "$tag" -R "KernelPanica/$repo" -p "$file" -p SHA256SUMS
   grep -F "  $file" SHA256SUMS | sha256sum -c -
   docker load -i "$file")
fi
# The first release with archives has no archived predecessor. Change only its version label.
printf 'FROM %s\nLABEL org.opencontainers.image.version=build-000000000000-1-1\n' "$ref" | docker build --pull=false -q -t "$old" -
node "$root/tests/products/generate.mjs" "$product" "$tmp/site"
cd "$tmp/site"
echo "YWS_IMAGE_REF=$old" > .env
cp "$root/setup-updater.sh" .
if [[ $product == yourwiki ]]; then chmod 644 fixture-admin.json; docker compose run --rm --no-deps yourwiki init-oidc /fixture-admin.json; fi
docker compose up -d --wait --wait-timeout 120 --pull never "$product" || { docker compose logs --tail 10 "$product";exit 1; }
before=$(docker compose ps -q "$product")
docker exec "$before" sh -c "echo persistent > $data/updater-canary"
args=()
if [[ $product == yourspace || $product == yourdash ]];then
  gh auth token > "$tmp/token"
  args+=("$tmp/token")
fi
sh setup-updater.sh github "$product" "$image" "${args[@]}"
unset COMPOSE_PROJECT_NAME
updater(){ docker compose run --rm --no-deps -T updater "$@"; }
updater check
test "$(docker compose ps -q "$product")" = "$before"
printf 'update %s %s\n' "$product" "$tag" | updater update "$tag"
after=$(docker compose ps -q "$product")
test -n "$after" && test "$before" != "$after" || exit 1
test "$(docker inspect -f '{{.Image}}' "$after")" = "$(docker image inspect -f '{{.Id}}' "$ref")"
test "$(docker exec "$after" cat "$data/updater-canary")" = persistent
test -s "updater-$product-image.json.recovery.json"
updater check | grep -F 'Up to date'
test "$(docker compose ps -q "$product")" = "$after"
echo "PASS $product $tag $(docker inspect -f '{{if .State.Health}}{{.State.Health.Status}}{{else}}{{.State.Status}}{{end}}' "$after")"
