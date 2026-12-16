import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { cpSync, existsSync, mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { tmpdir } from "node:os";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const project = JSON.parse(readFileSync(join(root, "package.json"), "utf8"));
const releaseDir = resolve(process.argv[2] ?? join(root, `dist/releases/v${project.version}`));
const previousDir = process.argv[3] ? resolve(process.argv[3]) : undefined;
const scratch = mkdtempSync(join(tmpdir(), "yourworkspace-sdk-consumer-"));
const vendor = join(scratch, "vendor");
const env = { ...process.env, npm_config_cache: join(root, ".local/npm-cache") };

function run(command, args) {
  execFileSync(command, args, { cwd: scratch, env, stdio: "inherit" });
}

function installAndVerify(directory) {
  const release = JSON.parse(readFileSync(join(directory, "release.json"), "utf8"));
  execFileSync("sha256sum", ["-c", "SHA256SUMS"], { cwd: directory, stdio: "inherit" });
  const dependencies = { react: project.dependencies.react, "react-dom": project.dependencies["react-dom"] };
  for (const archive of release.packages) {
    assert.match(archive, /^yourworkspace-[a-z-]+-\d+\.\d+\.\d+\.tgz$/);
    cpSync(join(directory, archive), join(vendor, archive));
    const [, name, packageVersion] = archive.match(/^yourworkspace-([a-z-]+)-(\d+\.\d+\.\d+)\.tgz$/);
    assert.equal(packageVersion, release.packageVersions?.[`@yourworkspace/${name}`] ?? release.version);
    dependencies[`@yourworkspace/${name}`] = `file:vendor/${archive}`;
  }
  writeFileSync(join(scratch, "package.json"), JSON.stringify({
    name: "independent-sdk-consumer",
    private: true,
    type: "module",
    dependencies,
    devDependencies: Object.fromEntries(["typescript", "vite", "@types/react", "@types/react-dom", "@types/node"].map((key) => [key, project.devDependencies[key]])),
    scripts: { build: "tsc --noEmit && vite build", test: "node verify.mjs" },
  }, null, 2));
  console.log(`Verifying installed SDK ${release.version}`);
  run("npm", ["install", "--no-audit", "--no-fund", "--prefer-offline"]);
  if (dependencies["@yourworkspace/markdown-editor"]) {
    writeFileSync(join(scratch, "markdown-probe.tsx"), `import {createRoot} from "react-dom/client";
import {MarkdownEditor} from "@yourworkspace/markdown-editor";
import "@yourworkspace/markdown-editor/styles.css";
const host=document.createElement("div");document.body.append(host);
createRoot(host).render(<MarkdownEditor source="**shared**" onChange={()=>{}} renderPreview={source=><p>{source}</p>}/>);
`);
    const main=join(scratch,"main.tsx");
    writeFileSync(main,readFileSync(main,"utf8")+'\nimport "./markdown-probe";\n');
    writeFileSync(join(scratch,"verify-markdown.mjs"), `import assert from "node:assert/strict";
import {createElement} from "react";
import {renderToStaticMarkup} from "react-dom/server";
import {MarkdownEditor,markdownAction} from "@yourworkspace/markdown-editor";
assert.equal(markdownAction("word",0,4,"underline").text,"<u>word</u>");
assert.ok(renderToStaticMarkup(createElement(MarkdownEditor,{source:"text",onChange:()=>{},renderPreview:source=>createElement("p",null,source)})).includes("Code + preview"));
`);
    run("node",["verify-markdown.mjs"]);
  }
  if (existsSync(join(directory, "sdk-catalog.json"))) {
    cpSync(join(directory, "examples"), join(scratch, "examples"), { recursive: true });
    const configPath = join(scratch, "tsconfig.json");
    const config = JSON.parse(readFileSync(configPath, "utf8"));
    config.include.push("examples");
    writeFileSync(configPath, JSON.stringify(config));
    const catalog = JSON.parse(readFileSync(join(directory, "sdk-catalog.json"), "utf8"));
    for (const source of Object.keys(catalog.templates ?? {})) {
      assert.match(source, /^starter\/(?:[a-z][a-z0-9-]*\/)*[a-z][a-z0-9-]*\.(ts|mjs)$/);
      const target = join(scratch, source);
      mkdirSync(dirname(target), {recursive:true});
      // Colocated starter files include private helpers and styles imported by the public template.
      cpSync(dirname(join(directory, source)), dirname(target), {recursive:true});
    }
    for (const example of catalog.examples) {
      assert.match(example, /^examples\/[a-z-]+\.(tsx?|mjs)$/);
      assert.ok(existsSync(join(scratch, example)), example);
      if (example.endsWith(".mjs")) run("node", [example]);
    }
    assert.deepEqual(catalog.packages.map(pkg => pkg.name).sort(), Object.keys(release.packageVersions).sort());
    for (const pkg of catalog.packages) {
      for (const [subpath, exports] of Object.entries(pkg.entryPointExports ?? { ".": pkg.exports })) {
        const expected = exports.filter(item => item.kind === "value").map(item => item.name);
        const specifier = pkg.name + (subpath === "." ? "" : subpath.slice(1));
        const probe = 'import assert from "node:assert/strict"; const mod = await import(' + JSON.stringify(specifier) +
          '); assert.deepEqual(Object.keys(mod).sort(), ' + JSON.stringify(expected.sort()) + ');';
        run("node", ["--input-type=module", "-e", probe]);
      }
    }
    if (dependencies["@yourworkspace/api-keys"]) {
      run("node", ["examples/api-keys.ts"]);
    }
    console.log("Public catalog matches installed modules; all shipped examples included in typecheck.");
  }
  run("npm", ["run", "build"]);
  run("npm", ["test"]);
  return release;
}

try {
  cpSync(join(root, "tests/consumer"), scratch, { recursive: true });
  mkdirSync(vendor);
  let previous;
  if (previousDir) {
    previous = installAndVerify(previousDir);
    run("node", ["upgrade-probe.mjs", "before", previous.version, JSON.stringify(previous.packageVersions ?? {})]);
  }
  const release = installAndVerify(releaseDir);
  if (previous) run("node", ["upgrade-probe.mjs", "after", release.version, JSON.stringify(release.packageVersions ?? {})]);
  const evidence = join(root, `dist/evidence/v${release.version}`);
  mkdirSync(evidence, { recursive: true });
  const name = previous ? "upgrade" : "consumer";
  cpSync(join(scratch, "package-lock.json"), join(evidence, `${name}-package-lock.json`));
  writeFileSync(join(evidence, `${name}-results.json`), `${JSON.stringify({
    version: release.version, packages: release.packages, install: "PASS", browserBundle: "PASS",
    publicExportsAndSsr: "PASS", localStorageRoundTrip: "PASS",
    ...(previous ? { previousVersion: previous.version, packageVersionsAndExports: "PASS", persistedObjectAfterUpgrade: "PASS" } : {}),
  }, null, 2)}\n`);
} finally {
  rmSync(scratch, { recursive: true, force: true });
}
