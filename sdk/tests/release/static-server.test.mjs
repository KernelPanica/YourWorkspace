import { test } from "node:test";
import assert from "node:assert/strict";
import {
  mkdtempSync,
  writeFileSync,
  mkdirSync,
  symlinkSync,
  rmSync,
} from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";
import { createServer } from "node:net";
import { fileURLToPath } from "node:url";
test("Node starter server serves assets and refuses paths outside the selected root", async (t) => {
  const fixture = mkdtempSync(path.join(os.tmpdir(), "sdk-static-"));
  t.after(() => rmSync(fixture, { recursive: true, force: true }));
  const root = path.join(fixture, "public");
  mkdirSync(root);
  writeFileSync(path.join(root, "index.html"), "<h1>Starter</h1>");
  writeFileSync(path.join(root, "app.js"), "export const ready=true;");
  writeFileSync(path.join(fixture, "secret"), "private");
  symlinkSync(path.join(fixture, "secret"), path.join(root, "escape"));
  const reservation = createServer();
  await new Promise((resolve) => reservation.listen(0, "127.0.0.1", resolve));
  const port = reservation.address().port;
  await new Promise((resolve) => reservation.close(resolve));
  const child = spawn(
    process.execPath,
    [
      fileURLToPath(new URL("../../starter/serve.mjs", import.meta.url)),
      "--directory",
      root,
      "--port",
      String(port),
    ],
    { stdio: ["ignore", "pipe", "pipe"] },
  );
  t.after(() => child.kill());
  await new Promise((resolve, reject) => {
    child.stdout.once("data", resolve);
    child.once("error", reject);
    child.once("exit", (code) => reject(Error("server exited " + code)));
  });
  const base = "http://127.0.0.1:" + port;
  let result = await fetch(base);
  assert.equal(result.status, 200);
  assert.equal(await result.text(), "<h1>Starter</h1>");
  result = await fetch(base + "/app.js");
  assert.equal(
    result.headers.get("content-type"),
    "text/javascript; charset=utf-8",
  );
  assert.equal(await result.text(), "export const ready=true;");
  for (const route of ["/escape", "/%2e%2e%2fsecret", "/missing", "/%FF"]) {
    result = await fetch(base + route);
    assert.equal(result.status, 404);
    assert.equal((await result.text()).includes("private"), false);
  }
  result = await fetch(base, { method: "HEAD" });
  assert.equal(result.status, 200);
  assert.equal(await result.text(), "");
  result = await fetch(base, { method: "POST" });
  assert.equal(result.status, 405);
});
