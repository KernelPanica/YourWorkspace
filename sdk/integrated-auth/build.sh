#!/usr/bin/env bash
set -euo pipefail
source_dir=$(realpath "${1:?Usage: build.sh YOURSPACE_SOURCE OUTPUT_KIT}")
output_dir=$(realpath -m "${2:?Output kit directory required}")
kit_dir=$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)
test -f "$source_dir/src/oidc/provider.ts"
mkdir -p "$output_dir"
# Docker's content IDs pin the complete engine, dependencies and wrapper.
build_tag="integrated-auth-provider:build-$$"
docker build --iidfile "$output_dir/provider.id" -t "$build_tag" "$source_dir"
docker build --target identity --build-arg "PROVIDER_IMAGE=$build_tag" --iidfile "$output_dir/image.id" "$kit_dir"
docker build --target installer --build-arg "PROVIDER_IMAGE=$build_tag" --iidfile "$output_dir/installer.id" "$kit_dir"
docker save --output "$output_dir/image.tar" "$(cat "$output_dir/image.id")" "$(cat "$output_dir/installer.id")"
node -e 'const fs=require("node:fs");fs.writeFileSync(process.argv[3],JSON.stringify({schema:1,image:fs.readFileSync(process.argv[1],"utf8").trim(),installer:fs.readFileSync(process.argv[2],"utf8").trim(),engine:"YourSpace OIDC"},null,2)+"\n")' "$output_dir/image.id" "$output_dir/installer.id" "$output_dir/manifest.json"
cp "$kit_dir/install.mjs" "$kit_dir/consumer-install.mjs" "$kit_dir/consumer-install.sh" "$kit_dir/README.md" "$output_dir/"
echo "Standalone kit built at $output_dir"
