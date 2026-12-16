import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, readdirSync, realpathSync, rmSync } from "node:fs";
import { join, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { createElement as h } from "react";
import { renderToString } from "react-dom/server";
import { AppShell, Button, Card, ListPage, SettingsPage } from "@yourworkspace/ui";
import { themes } from "@yourworkspace/tokens";
import { StorageError } from "@yourworkspace/storage-core";
import { LocalStorage } from "@yourworkspace/storage-local";
import { RcloneStorage } from "@yourworkspace/storage-rclone";

const installRoot = realpathSync("node_modules") + sep;
const packages = Object.keys(JSON.parse(readFileSync("package.json", "utf8")).dependencies).filter(name=>name.startsWith("@yourworkspace/")).map(name=>name.slice("@yourworkspace/".length));
for (const name of packages) {
  const path = realpathSync(fileURLToPath(import.meta.resolve(`@yourworkspace/${name}`)));
  assert.ok(path.startsWith(installRoot), `${path} escaped the isolated installation`);
}
for (const path of ["@yourworkspace/tokens/styles.css", "@yourworkspace/ui/styles.css"]) {
  const stylesheet = readFileSync(fileURLToPath(import.meta.resolve(path)), "utf8");
  assert.match(stylesheet, /(?:--yws-|\.yws-)/);
}
assert.deepEqual(themes, ["light", "dark"]);
assert.equal(typeof RcloneStorage, "function");
const storageRoot = mkdtempSync(join(process.cwd(), ".consumer-storage-"));
try {
  const local = new LocalStorage({ root: storageRoot, maxBytes: 16, timeoutMs: 2000 });
  await local.put("sdk-record", new Blob([Uint8Array.of(0, 9, 255)]).stream());
  assert.equal((await local.stat("sdk-record")).size, 3);
  assert.deepEqual(new Uint8Array(await new Response(await local.get("sdk-record")).arrayBuffer()), Uint8Array.of(0, 9, 255));
  await local.delete("sdk-record");
  await assert.rejects(() => local.get("sdk-record"), (error) => error instanceof StorageError && error.code === "NOT_FOUND");
} finally {
  rmSync(storageRoot, { recursive: true, force: true });
}
const html = renderToString(h(AppShell, { productName: "Independent", navigation: [] },
  h(ListPage, { title: "Work" }, h(Card, { title: "Board" }, h(Button, null, "Open"))),
  h(SettingsPage, { title: "Settings", state: { kind: "forbidden", title: "Forbidden" } })));
for (const text of ["Independent", "Board", "Open", "Forbidden"]) assert.ok(html.includes(text));
const bundled = readdirSync("dist/assets");
assert.ok(bundled.some((name) => name.endsWith(".js")));
assert.ok(bundled.filter((name) => name.endsWith(".css")).some((name) =>
  readFileSync(join("dist/assets", name), "utf8").includes("--yws-color-primary"),
));
for (const asset of bundled.filter((name) => name.endsWith(".js"))) {
  const contents = readFileSync(join("dist/assets", asset), "utf8");
  assert.doesNotMatch(contents, /node:(?:fs|child_process)|storage-rclone/);
}
console.log(`${packages.length} tarball exports resolved locally, CSS and browser bundle verified; React SSR and installed LocalStorage passed.`);

const tokensCSS = fileURLToPath(import.meta.resolve("@yourworkspace/tokens/styles.css"));
if (readFileSync(tokensCSS, "utf8").includes('font-family: "Raleway"')) {
  const css = readFileSync(tokensCSS, "utf8");
  assert.equal((css.match(/unicode-range: U\+0400-052F;/g) ?? []).length, 2);
  assert.match(css, /font-style: italic/);
  assert.match(css, /--yws-font-sans: "Raleway", "IBM Plex Sans Variable", "IBM Plex Sans"/);
  for (const name of ["raleway-cyrillic", "raleway-cyrillic-italic"]) {
    const asset = fileURLToPath(import.meta.resolve(`@yourworkspace/tokens/fonts/${name}.ttf`));
    assert.equal(realpathSync(asset), realpathSync(join(tokensCSS, "..", "fonts", `${name}.ttf`)));
    assert.equal(readFileSync(asset).subarray(0, 4).toString("hex"), "00010000");
    assert.ok(bundled.some(file => file.startsWith(name + "-") && file.endsWith(".ttf")), `Missing bundled font: ${name}`);
  }
  assert.match(readFileSync(join(tokensCSS, "..", "fonts/raleway-OFL.txt"), "utf8"), /SIL OPEN FONT LICENSE/);
  console.log("PASS local Cyrillic-only Raleway CSS, normal/italic public SSR exports, OFL and fresh bundled TTF files");
}

if (readFileSync(tokensCSS, "utf8").includes('--yws-brand-olive')) {
  const css=readFileSync(tokensCSS,"utf8");
  assert.match(css,/--yws-brand-olive: #565449/);
  assert.match(css,/--yws-brand-cream: #FFFBF4/);
  assert.match(css,/--yws-color-primary: #D8CFBC/);
  assert.match(css,/:root\[data-theme="auto"\]/);
  console.log("PASS installed reference palette, shared logo color slots and automatic dark theme");
}
