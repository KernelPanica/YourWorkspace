import { test } from "node:test";
import assert from "node:assert/strict";
import * as fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { provision } from "../setup.mjs";

function fixture(t) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "github-setup-"));
  t.after(() => fs.rmSync(tmp, { recursive: true, force: true }));
  const root = path.join(tmp, "kit");
  fs.mkdirSync(root);
  const base = path.join(root, "compose.yaml");
  fs.writeFileSync(base, "services: {}\n");
  fs.writeFileSync(path.join(root, ".env"), Buffer.from([65, 61, 255, 10]));
  fs.chmodSync(path.join(root, ".env"), 0o640);
  const configure = (product = "yourtask", overrides = {}, token) => {
    const repositories = { yourtask: "YourTask", yourwiki: "yourwiki", yourspace: "YourSpace", yourdash: "YourDash" };
    const config = {
      directory: root, repository: `https://github.com/KernelPanica/${repositories[product]}`,
      image: "updater@sha256:" + "a".repeat(64), product, targets: product,
      profile: "custom-pg-redis", files: base, project: "fixture", variant: "full-workspace", service: `updater-${product}`, ...overrides,
    };
    const args = ["--github", ...Object.values(config), ...(token ? [token] : [])];
    return provision(args, { lock: async (_, action) => action(), execute: () => { throw Error("No GPG or network commands allowed"); }, print: () => {} });
  };
  return { tmp, root, base, configure, config: p => JSON.parse(fs.readFileSync(path.join(root, `updater-${p}.json`), "utf8")) };
}

test("GitHub setup supports four products, exact installed profiles and repeat setup without GPG", async t => {
  for (const product of ["yourwiki", "yourtask", "yourspace", "yourdash"]) {
    const f = fixture(t);
    await f.configure(product);
    const c = f.config(product);
    assert.equal(c.product, product);
    assert.equal(c.variant, "full-workspace");
    assert.equal(c.build_profile, "custom-pg-redis");
    assert.equal("trusted_signers" in c, false);
    assert.equal("token_file" in c, false);
    const before = fs.readFileSync(path.join(f.root, ".env"));
    await f.configure(product);
    assert.deepEqual(fs.readFileSync(path.join(f.root, ".env")), before);
    assert.equal(before[2], 255);
    assert.equal(fs.statSync(path.join(f.root, ".env")).mode & 0o777, 0o640);
  }
});

test("GitHub setup isolates a private token and replaces legacy updater mounts", async t => {
  const f = fixture(t), token = path.join(f.tmp, "token");
  fs.writeFileSync(token, "private-value", { mode: 0o600 });
  await f.configure("yourspace", { variant: "standalone", service: "updater" }, token);
  const c = f.config("yourspace");
  assert.equal(c.token_file, "/run/updater/github-token");
  const compose = fs.readFileSync(path.join(f.root, "updater-yourspace-compose.yaml"), "utf8");
  assert.match(compose, /volumes: !override/);
  assert.match(compose, /environment: !override/);
  assert.match(compose, /"read_only":true/);
  assert.match(compose, /"create_host_path":false/);
  assert.doesNotMatch(compose + JSON.stringify(c), /private-value|GNUPGHOME|\/trust/);
  assert.equal(c.compose_files.at(-1), c.override_file);
});

test("GitHub setup rejects missing identity, unsafe token permissions and conflicting configuration", async t => {
  const f = fixture(t);
  for (const profile of ["", "<no value>"]) await assert.rejects(f.configure("yourtask", { profile }), /build-profile/);
  await assert.rejects(f.configure("yourtask", { variant: "" }), /installation-variant/);
  await assert.rejects(f.configure("yourtask", { repository: "https://github.com/other/YourTask" }), /repository/);
  const token = path.join(f.tmp, "token");
  fs.writeFileSync(token, "private-value", { mode: 0o644 });
  await assert.rejects(f.configure("yourtask", {}, token), /private file/);
  const nested = path.join(f.root, "token");
  fs.writeFileSync(nested, "private-value", { mode: 0o600 });
  await assert.rejects(f.configure("yourtask", {}, nested), /outside the installation/);
  await f.configure();
  await assert.rejects(f.configure("yourtask", { profile: "another" }), /configuration differs/);
});

test("multiple product configurations preserve all image overrides with own override last", async t => {
  const f = fixture(t);
  await f.configure("yourtask");
  const task = f.config("yourtask");
  await f.configure("yourdash", { files: task.compose_files.join(",") });
  for (const product of ["yourtask", "yourdash"]) {
    const c = f.config(product);
    assert.equal(c.compose_files.at(-1), c.override_file);
    assert.ok(c.compose_files.includes(path.join(f.root, "updater-yourtask-image.json")));
    assert.ok(c.compose_files.includes(path.join(f.root, "updater-yourdash-image.json")));
  }
});
