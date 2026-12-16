#!/bin/sh
set -eu
if ! id sdktest >/dev/null 2>&1; then
  addgroup -g 10001 sdktest
  adduser -D -H -u 10001 -G sdktest sdktest
fi
# smbpasswd expects the new password twice on stdin.
(cat /run/secrets/smb_password; cat /run/secrets/smb_password) | smbpasswd -s -a sdktest >/dev/null
exec smbd --foreground --no-process-group --configfile=/etc/sdk-smb/smb.conf
