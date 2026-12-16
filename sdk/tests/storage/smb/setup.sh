#!/bin/sh
set -eu
here=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
root=$(cd "$here/../../.." && pwd)
state="$root/.local/smb-test"
rclone=${YOURWORKSPACE_TEST_RCLONE:-"$root/.local/rclone-v1.76.0/rclone"}
if [ ! -x "$rclone" ]; then rclone=$(command -v rclone); fi
umask 077
mkdir -p "$state"
if [ ! -s "$state/password" ]; then openssl rand -hex 24 > "$state/password"; fi
# Passing the password on stdin keeps it out of process arguments.
obscured=$("$rclone" obscure - < "$state/password")
printf '[sdk-smb]\ntype = smb\nhost = 127.0.0.1\nport = 1445\nuser = sdktest\npass = %s\n' "$obscured" > "$state/rclone.conf"
docker compose -f "$here/compose.yaml" up -d
for attempt in $(seq 1 20); do
  if "$rclone" --config "$state/rclone.conf" --retries 1 --low-level-retries 1 lsf sdk-smb:sdk-test >/dev/null 2>&1; then
    printf 'Ready: smb://127.0.0.1:1445/sdk-test\nConfig: %s\n' "$state/rclone.conf"
    exit 0
  fi
  sleep 1
done
echo 'The SMB share did not become ready.' >&2
exit 1
