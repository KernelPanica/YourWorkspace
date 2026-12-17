#!/usr/bin/env node
import fs from "node:fs";
import {productsRoot} from "./product-path.mjs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const root =
  process.argv[2] === "--output-root" && process.argv[3]
    ? path.resolve(process.argv[3])
    : productsRoot();
const products = {
  YourTask: "yourtask",
  YourSpace: "yourspace",
  YourDash: "yourdash",
  yourwiki: "yourwiki",
};
const template = fs.readFileSync(new URL("./release-candidate.yml.template", import.meta.url), "utf8")
  .replaceAll("@VALIDATION_STEP@", () => "      - name: Validate inputs\n        env:\n          VERSION: ${{ inputs.version }}\n          PALETTE: ${{ inputs.palette }}\n          COLOR: ${{ inputs.color_mode }}\n          CHANGES: ${{ inputs.changes }}\n          SETTINGS: ${{ inputs.settings }}\n          MIGRATIONS: ${{ inputs.migrations }}\n          OWNER: ${{ github.repository_owner }}\n@ENVS@        run: |\n          set -euo pipefail\n          jq -en --argjson m \"$MIGRATIONS\" '$m | type == \"array\" and all(.[]; type == \"string\" and length > 0)' >/dev/null\n          [[ \"$VERSION\" =~ ^v[0-9]+\\.[0-9]+\\.[0-9]+(-[0-9A-Za-z.-]+)?$ ]]\n          [[ \"$PALETTE\" =~ ^(olive|blue|orange|purple)$ ]]\n          [[ \"$COLOR\" =~ ^(adaptive|light|dark)$ ]]\n@VALIDATE@          PROFILE=\"@PROFILE@\"\n          IMAGE=\"ghcr.io/${OWNER,,}/@PRODUCT@\"\n          jq -en --arg version \"$VERSION\" --arg profile \"$PROFILE\" --arg image \"$IMAGE\" \\\n            --argjson changes \"$CHANGES\" --argjson settings \"$SETTINGS\" '\n            def text: type == \"string\" and (test(\"[^[:space:]]\"));\n            ($changes | type == \"array\" and length > 0 and all(.[]; (keys == [\"description\", \"needs_input\"]) and (.description | text) and (.needs_input | type == \"boolean\"))) and\n            ($settings | type == \"array\" and all(.[]; ((keys - [\"default_description\"]) == [\"description\", \"name\", \"needs_input\"]) and ((has(\"default_description\") | not) or (.default_description | text and length <= 500)) and (.description | text) and (.name | type == \"string\" and test(\"^[A-Z_][A-Z0-9_]*$\")) and (.needs_input | type == \"boolean\")) and ([.[].name] | length == (unique | length)))\n            ' >/dev/null\n          echo \"PROFILE=$PROFILE\" >> \"$GITHUB_ENV\"\n          echo \"IMAGE=$IMAGE\" >> \"$GITHUB_ENV\"\n")
  .replaceAll("@LABEL_CHECKS@", () => "          actual_profile=$(jq -er '.[0].Config.Labels[\"io.ecosystem.build-profile\"] | select(type == \"string\" and length > 0)' \"$RUNNER_TEMP/candidate-image.json\")\n          actual_db=$(jq -er '(.[0].Config.Labels[\"net.yws.database-type\"] // ([.[0].Config.Env[] | select(startswith(\"YOURSPACE_DATABASE_TYPE=\")) | ltrimstr(\"YOURSPACE_DATABASE_TYPE=\")][0])) | select(type == \"string\" and length > 0)' \"$RUNNER_TEMP/candidate-image.json\")\n          actual_sessions=$(jq -er '(.[0].Config.Labels[\"net.yws.session-type\"] // ([.[0].Config.Env[] | select(startswith(\"YOURSPACE_SESSION_TYPE=\")) | ltrimstr(\"YOURSPACE_SESSION_TYPE=\")][0])) | select(type == \"string\" and length > 0)' \"$RUNNER_TEMP/candidate-image.json\")\n          [[ \"$actual_profile\" = \"$PROFILE\" && \"$actual_db\" = \"$DB_TYPE\" && \"$actual_sessions\" = \"$SESSION_TYPE\" ]]\n          [[ \"$actual_profile\" =~ ^[A-Za-z0-9._,-]{1,200}$ ]]\n          echo \"PROFILE=$actual_profile\" >> \"$GITHUB_ENV\"\n");
const cacheInput =
  "      cache:\n        description: Cache provider\n        type: choice\n        options: [integrated, redis]\n";
const wikiInput =
  "      providers:\n        description: Comma-separated storage providers (local, google, onedrive, github, smb, sftp)\n        default: local\n        required: true\n        type: string\n      drive_transport:\n        description: Google Drive transport (rclone requires google provider)\n        type: choice\n        options: [api, rclone]\n";
for (const [directory, product] of Object.entries(products)) {
  const cached = ["yourtask", "yourwiki"].includes(product),
    wiki = product === "yourwiki",
    primary = true;
  let inputs = (cached ? cacheInput : "") + (wiki ? wikiInput : "");
  let envs =
    (cached ? "          CACHE: ${{ inputs.cache }}\n" : "") +
    (wiki
      ? "          PROVIDERS: ${{ inputs.providers }}\n          TRANSPORT: ${{ inputs.drive_transport }}\n"
      : "");
  let validate = cached
    ? '          [[ "$CACHE" =~ ^(integrated|redis)$ ]]\n'
    : "";
  if (wiki)
    validate +=
      '          [[ "$PROVIDERS" =~ ^(local|google|onedrive|github|smb|sftp)(,(local|google|onedrive|github|smb|sftp))*$ ]]\n          IFS=, read -ra selected <<< "$PROVIDERS"\n          [[ $(printf \'%s\\n\' "${selected[@]}" | sort -u | wc -l) -eq ${#selected[@]} ]]\n          [[ "$TRANSPORT" =~ ^(api|rclone)$ ]]\n          if [[ "$TRANSPORT" = rclone ]]; then [[ ",$PROVIDERS," = *,google,* ]]; fi\n';
  let profile =
    "${PALETTE}.${COLOR}" +
    (cached ? ".${CACHE}" : "") +
    (wiki ? ".${PROVIDERS}.${TRANSPORT}" : "");
  let args =
    (cached ? "            YWS_CACHE_TYPE=${{ inputs.cache }}\n" : "") +
    (wiki
      ? "            YOURWIKI_STORAGE_PROVIDERS=${{ inputs.providers }}\n            YOURWIKI_DRIVE_TRANSPORT=${{ inputs.drive_transport }}\n"
      : "");
  const options = [
    "integrated.integrated",
    "integrated.redis",
    ...(primary ? ["postgres.integrated", "postgres.redis"] : []),
  ];
  inputs +=
    "      storage:\n        description: Primary database and session store\n        type: choice\n        options: [" +
    options.join(", ") +
    "]\n";
  envs += "          STORAGE: ${{ inputs.storage }}\n";
  validate +=
    '          case "$STORAGE" in ' +
    options.join("|") +
    ") ;; *) exit 1 ;; esac\n";
  validate +=
    '          echo "DB_TYPE=${STORAGE%%.*}" >> "$GITHUB_ENV"\n          echo "SESSION_TYPE=${STORAGE#*.}" >> "$GITHUB_ENV"\n';
  validate +=
    '          suffix=""\n          if [[ "$STORAGE" != integrated.integrated ]]; then suffix=".$STORAGE"; fi\n';
  profile += "${suffix}";
  const prefix = product === "yourdash" ? "YOURDASH" : "YWS";
  if (primary)
    args += "            " + prefix + "_DATABASE_TYPE=${{ env.DB_TYPE }}\n";
  args += "            " + prefix + "_SESSION_TYPE=${{ env.SESSION_TYPE }}\n";
  let result = template;
  for (const [key, value] of Object.entries({
    INPUTS: inputs,
    ENVS: envs,
    VALIDATE: validate,
    PROFILE: profile,
    ARGS: args,
    PRODUCT: product,
  }))
    result = result.replaceAll("@" + key + "@", value);
  const target = path.join(
    root,
    directory,
    ".github/workflows/release-candidate.yml",
  );
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, result);
}
