import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { packStarter } from "./pack-starter.mjs";
import { componentCatalog, starterExports } from "./component-catalog.mjs";
import { cpSync, copyFileSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const version = JSON.parse(readFileSync(join(root, "package.json"), "utf8")).version;
const destination = resolve(process.argv[2] ?? join(root, `dist/releases/v${version}`));
const packages = ["shell-ui", "auth-ui", "core", "tokens", "ui", "markdown-editor", "storage-core", "storage-local", "storage-rclone", "cache", "api-keys"];
mkdirSync(destination, { recursive: true });
if (readdirSync(destination).some((file) => file.endsWith(".tgz"))) {
  throw new Error(`Release directory already contains archives: ${destination}. Choose a new destination; historical releases are immutable.`);
}
const packageVersions = Object.fromEntries(packages.map((name) => [
  `@yourworkspace/${name}`, JSON.parse(readFileSync(join(root, "packages", name, "package.json"), "utf8")).version,
]));
const hashes = [];

for (const name of packages) {
  const pkgName = `@yourworkspace/${name}`;
  if (name === "cache" || name === "api-keys") {
    // Use the same packer as the products that vendor these server packages.
    execFileSync("npm", ["pack", join(root, "packages", name), "--pack-destination", destination], {
      stdio: "inherit", env: { ...process.env, npm_config_cache: process.env.npm_config_cache || join(root, ".local/npm-cache") },
    });
  } else {
    execFileSync("pnpm", ["--dir", join(root, "packages", name), "pack", "--pack-destination", destination], { stdio: "inherit" });
  }
  const packageVersion = packageVersions[pkgName];
  const filename = `yourworkspace-${name}-${packageVersion}.tgz`;
  const archive = join(destination, filename);
  const files = execFileSync("tar", ["-tzf", archive], { encoding: "utf8" }).trim().split("\n");
  for (const file of files) {
    if (!/^package\/(?:dist\/.+|package\.json|(?:README|LICENSE)(?:\.[a-z]+)?)$/i.test(file) ||
        file.includes("..") || /(?:^|\/)(?:\.env[^/]*|node_modules|\.git)(?:\/|$)|\.(?:pem|key|zip)$/i.test(file)) {
      throw new Error(`Unexpected path in ${filename}: ${file}`);
    }
  }
  const manifest = JSON.parse(execFileSync("tar", ["-xOzf", archive, "package/package.json"], { encoding: "utf8" }));
  if (manifest.name !== pkgName || manifest.version !== packageVersion) throw new Error(`Wrong manifest in ${filename}`);
  for (const dependencies of [manifest.dependencies, manifest.peerDependencies, manifest.optionalDependencies]) {
    for (const [dependency, spec] of Object.entries(dependencies ?? {})) {
      if (/^(workspace:|link:|file:)/.test(spec) || (dependency.startsWith("@yourworkspace/") && spec !== packageVersions[dependency])) {
        throw new Error(`Nonportable dependency ${dependency} in ${filename}: ${spec}`);
      }
    }
  }
  const validateExports = (exports) => {
    if (typeof exports === "string" && !files.includes(`package/${exports.replace(/^\.\//, "")}`)) {
      throw new Error(`Missing public export ${exports} in ${filename}`);
    }
    if (exports && typeof exports === "object") Object.values(exports).forEach(validateExports);
  };
  if (!manifest.exports) throw new Error(`Missing exports in ${filename}`);
  validateExports(manifest.exports);
  hashes.push(`${createHash("sha256").update(readFileSync(archive)).digest("hex")}  ${filename}`);
}

const filenames = hashes.map((line) => line.split("  ")[1]);
const extraArchives = readdirSync(destination).filter((file) => file.endsWith(".tgz") && !filenames.includes(file));
if (extraArchives.length) throw new Error(`Unexpected archives in release directory: ${extraArchives.join(", ")}`);
writeFileSync(join(destination, "SHA256SUMS"), `${hashes.join("\n")}\n`);
let commit = null;
try {
  commit = execFileSync("git", ["rev-parse", "HEAD"], { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
} catch {
  // A fresh local repository may not have a revision yet.
}
writeFileSync(join(destination, "release.json"), `${JSON.stringify({ version, commit, packageVersions, packages: filenames }, null, 2)}\n`);
copyFileSync(join(root, "CHANGELOG.md"), join(destination, "CHANGELOG.md"));
copyFileSync(join(root, "docs", "api-changelog.md"), join(destination, "API-CHANGELOG.md"));
copyFileSync(join(root, "docs", "install-release.md"), join(destination, "INSTALL.md"));
copyFileSync(join(root, "docs", "banner.md"), join(destination, "banner.md"));
copyFileSync(join(root, "docs", "palette.md"), join(destination, "PALETTE.md"));
writeFileSync(join(destination, "mechanisms.md"), readFileSync(join(root, "docs", "mechanisms.md"), "utf8").replaceAll("](../examples/", "](examples/"));
copyFileSync(join(root,"docs","admin-api-access.md"),join(destination,"admin-api-access.md"));
copyFileSync(join(root,"docs","shared-ui.md"),join(destination,"shared-ui.md"));
cpSync(join(root,"contracts"),join(destination,"contracts"),{recursive:true});
writeFileSync(join(destination, "SDK-GUIDE.md"), readFileSync(join(root, "docs", "sdk-guide.md"), "utf8").replaceAll("](../examples/", "](examples/"));
cpSync(join(root, "examples"), join(destination, "examples"), { recursive: true });
const updaterFiles = ["Dockerfile", "README.md", "update", "updater.mjs", "github.mjs", "setup.mjs", "tests/release-fixture.mjs", "tests/github.test.mjs", "tests/setup.test.mjs", "setup-updater.sh", "tests/update.test.mjs"];
mkdirSync(join(destination, "updater", "tests"), { recursive: true });
for (const file of updaterFiles) {
  copyFileSync(join(root, "updater", file), join(destination, "updater", file));
}
copyFileSync(join(root, "docs/updater-publication.md"), join(destination, "updater/PUBLICATION.md"));
// Only application-owned deployment templates are released; never include runtime
// identity databases, environment files, generated credentials or build state.
const integratedAuthFiles = [".dockerignore", "Dockerfile", "start.mjs", "install.mjs", "consumer-install.mjs", "consumer-install.sh", "build.sh", "README.md"];
mkdirSync(join(destination, "integrated-auth"), { recursive: true });
for (const file of integratedAuthFiles) {
  copyFileSync(join(root, "integrated-auth", file), join(destination, "integrated-auth", file));
}
const catalog = componentCatalog(root, packages, version);
catalog.starter = { source: "starter/main.tsx", preview: "starter/dist/index.html", guide: "starter/README.md" };
catalog.examples = readdirSync(join(destination, "examples")).sort().map(file => "examples/" + file);
catalog.recipes = JSON.parse(readFileSync(join(root, "docs/recipes.json"), "utf8"));
catalog.templates = {};
for (const recipe of catalog.recipes) {
  const pkg = catalog.packages.find(pkg => pkg.name === recipe.package);
  let exports;
  if (recipe.template) {
    exports = catalog.templates[recipe.template] ??= starterExports(root, recipe.template);
  } else {
    exports = (pkg?.entryPointExports?.[recipe.entryPoint ?? "."] ?? pkg?.exports ?? []).map(item => item.name);
  }
  if (!catalog.examples.includes("examples/" + recipe.example) ||
      !recipe.exports.every(name => exports.includes(name))) {
    throw new Error("Recipe refers to an unavailable public API or example: " + recipe.task);
  }
}
writeFileSync(join(destination, "sdk-catalog.json"), JSON.stringify(catalog, null, 2) + "\n");
packStarter(root, destination, filenames);
const bundle = `yourworkspace-sdk-${version}.tar.gz`;
execFileSync("tar", [
  "--sort=name", "--mtime=@0", "--owner=0", "--group=0", "--numeric-owner",
  "-czf", join(destination, bundle), "-C", destination,
  ...[...filenames, "SHA256SUMS", "release.json", "INSTALL.md", "API-CHANGELOG.md", "CHANGELOG.md", "banner.md", "PALETTE.md", "SDK-GUIDE.md", "mechanisms.md", "shared-ui.md", "admin-api-access.md", "contracts", "sdk-catalog.json", "examples", "starter", "updater", "integrated-auth"].sort(),
]);

writeFileSync(join(destination, bundle + ".sha256"), createHash("sha256").update(readFileSync(join(destination, bundle))).digest("hex") + "  " + bundle + "\n");
