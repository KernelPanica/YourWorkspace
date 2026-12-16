#!/bin/sh
# One-shot installer: Docker CLI/socket are not mounted into running services.
set -eu
cd "$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)"
kit=$PWD/integrated-auth
for file in installer.id image.tar consumer-install.mjs; do
 test -f "$kit/$file" || { echo "Missing integrated identity installer: $file" >&2; exit 1; }
done
test -S /var/run/docker.sock || { echo 'Docker socket /var/run/docker.sock is required' >&2; exit 1; }
image=$(cat "$kit/installer.id")
case "$image" in sha256:*) ;; *) echo 'Invalid helper image ID' >&2; exit 1;; esac
docker load --input "$kit/image.tar" >/dev/null
socket_group=$(stat -c '%g' /var/run/docker.sock)
exec docker run --rm --user "$(id -u):$(id -g)" --group-add "$socket_group" \
 -v /var/run/docker.sock:/var/run/docker.sock -v "$PWD:$PWD" -w "$PWD" \
 --entrypoint node "$image" install-integrated.mjs "$@"
