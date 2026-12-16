import assert from "node:assert/strict";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { LocalStorage } from "@yourworkspace/storage-local";

const [phase, version, versionsJson = "{}"] = process.argv.slice(2);
const packageVersions = JSON.parse(versionsJson);
assert.ok(phase === "before" || phase === "after");
const names = ["tokens", "ui", "storage-core", "storage-local", "storage-rclone"];
const modules = {};
for (const name of names) {
  const manifest = JSON.parse(await readFile(join("node_modules", "@yourworkspace", name, "package.json"), "utf8"));
  assert.equal(manifest.version, packageVersions[`@yourworkspace/${name}`] ?? version);
  modules[name] = Object.keys(await import(`@yourworkspace/${name}`)).sort();
}
const root = join(process.cwd(), ".upgrade-data");
await mkdir(root, { recursive: true });
const storage = new LocalStorage({ root, maxBytes: 64, timeoutMs: 2000 });
const snapshotFile = join(root, "exports.json");
const payload = Uint8Array.of(0, 9, 255, 44);
if (phase === "before") {
  await storage.put("upgrade-record", new Blob([payload]).stream());
  await writeFile(snapshotFile, JSON.stringify(modules));
} else {
  assert.deepEqual(new Uint8Array(await new Response(await storage.get("upgrade-record")).arrayBuffer()), payload);
  assert.equal((await storage.stat("upgrade-record")).size, payload.length);
  const oldExports = JSON.parse(await readFile(snapshotFile, "utf8"));
  for (const name of names) {
    for (const exported of oldExports[name]) assert.ok(modules[name].includes(exported), `Missing ${name}.${exported}`);
  }
  console.log("Upgrade kept the previous public exports and reopened the same stored object.");
}
