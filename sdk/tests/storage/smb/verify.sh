#!/bin/sh
set -eu
here=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
root=$(cd "$here/../../.." && pwd)
state="$root/.local/smb-test"
rclone=${YOURWORKSPACE_TEST_RCLONE:-"$root/.local/rclone-v1.76.0/rclone"}
if [ ! -x "$rclone" ]; then rclone=$(command -v rclone); fi
rc() { "$rclone" --config "$state/rclone.conf" --retries 1 --low-level-retries 1 "$@"; }
work=$(mktemp -d)
remote="sdk-smb:sdk-test/verify-$(openssl rand -hex 12)"
cleanup() {
  rc purge "$remote" >/dev/null || echo "Check test folder: $remote" >&2
  rm -f "$work/input" "$work/output" "$work/oversize" "$work/errors"
  rmdir "$work"
}
rc mkdir "$remote"
trap cleanup EXIT
rc about sdk-smb:sdk-test --json | node --input-type=module -e 'let input=""; for await (const chunk of process.stdin) input+=chunk; const capacity=JSON.parse(input).total; if(capacity!==2**30) throw Error(String(capacity)); console.log("SMB capacity:",capacity,"bytes");'
openssl rand 65536 > "$work/input"
rc copyto "$work/input" "$remote/object"
rc copyto "$remote/object" "$work/output"
cmp "$work/input" "$work/output"
rc deletefile "$remote/object"
test -z "$(rc lsf "$remote")"
echo 'PASS SMB write, byte comparison and delete'
if [ "${1:-}" = "--quota" ]; then
  # This is deliberately opt-in: it temporarily consumes the available share.
  truncate -s 1073741825 "$work/oversize"
  if rc copyto "$work/oversize" "$remote/oversize" 2>"$work/errors"; then
    echo 'The server unexpectedly accepted a file larger than the share.' >&2
    exit 1
  fi
  if ! grep -Eiq 'disk.full|no space|not enough (available )?(disk )?space|insufficient.*space|disk (is|was) full|0xc000007f' "$work/errors"; then
    cat "$work/errors" >&2
    exit 1
  fi
  echo 'PASS server rejected oversized write with a disk-space error'
fi
