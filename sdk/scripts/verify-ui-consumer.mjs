import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, writeFileSync, rmSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
const root = fileURLToPath(new URL("../", import.meta.url));
const uiVersion = JSON.parse(readFileSync(join(root, "packages/ui/package.json"), "utf8")).version;
const tokensVersion = JSON.parse(readFileSync(join(root, "packages/tokens/package.json"), "utf8")).version;
const suiteVersion = JSON.parse(readFileSync(join(root, "package.json"), "utf8")).version;
const stage = mkdtempSync(join(root, ".local/ui-consumer-"));
try {
  writeFileSync(join(stage, "package.json"), JSON.stringify({ private: true, type: "module", dependencies: {
    "@yourworkspace/ui": `file:${root}dist/releases/ui-v${uiVersion}/yourworkspace-ui-${uiVersion}.tgz`,
    "@yourworkspace/tokens": `file:${root}dist/releases/v${suiteVersion}/yourworkspace-tokens-${tokensVersion}.tgz`,
    react: "19.3.1", "react-dom": "19.3.1",
  } }));
  execFileSync("npm", ["install", "--offline", "--ignore-scripts", "--no-audit", "--no-fund", "--cache", join(root, ".local/npm-cache")], { cwd: stage, stdio: "inherit" });
  writeFileSync(join(stage, "verify.mjs"), `import assert from 'node:assert/strict';
import {createElement as h} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {Banner, Button} from '@yourworkspace/ui';
assert.match(renderToStaticMarkup(h(Banner, {tone: 'error', title: 'Failure', actions: h(Button, null, 'Retry')})), /role="alert"/);
console.log('Installed Banner and Button render successfully');`);
  execFileSync("node", ["verify.mjs"], { cwd: stage, stdio: "inherit" });
  const manifest = JSON.parse(readFileSync(join(stage, "node_modules/@yourworkspace/ui/package.json")));
  assert.equal(manifest.dependencies["@yourworkspace/tokens"], tokensVersion);
  execFileSync("node", ["--input-type=module", "-e", "import.meta.resolve('@yourworkspace/ui/styles.css'); import.meta.resolve('@yourworkspace/tokens/styles.css');"], { cwd: stage, stdio: "inherit" });
  console.log(`UI ${uiVersion} + tokens ${tokensVersion} isolated offline installation: PASS`);
} finally { rmSync(stage, { recursive: true, force: true }); }
