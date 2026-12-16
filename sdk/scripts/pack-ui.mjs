import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const manifest = JSON.parse(readFileSync(join(root, "packages/ui/package.json"), "utf8"));
const tokens = JSON.parse(readFileSync(join(root, "packages/tokens/package.json"), "utf8"));
const destination = join(root, `dist/releases/ui-v${manifest.version}`);
const filename = `yourworkspace-ui-${manifest.version}.tgz`;
mkdirSync(destination, { recursive: true });
if (existsSync(join(destination, filename))) throw new Error(`Release already exists: ${filename}`);
const stage = mkdtempSync(join(tmpdir(), "yws-ui-pack-"));
try {
  cpSync(join(root, "packages/ui/dist"), join(stage, "dist"), { recursive: true });
  manifest.dependencies["@yourworkspace/tokens"] = tokens.version;
  writeFileSync(join(stage, "package.json"), JSON.stringify(manifest, null, 2));
  execFileSync("npm", ["pack", "--pack-destination", destination, "--cache", join(root, ".local/npm-cache")], { cwd: stage, stdio: "inherit" });
  const digest = createHash("sha256").update(readFileSync(join(destination, filename))).digest("hex");
  writeFileSync(join(destination, "SHA256SUMS"), `${digest}  ${filename}\n`);
  writeFileSync(join(destination, "release.json"), `${JSON.stringify({ version: manifest.version, packages: [filename], dependencies: { "@yourworkspace/tokens": tokens.version } }, null, 2)}\n`);
} finally { rmSync(stage, { recursive: true, force: true }); }
