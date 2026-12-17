import {fixture as releaseFixture, tag as fixtureTag} from "./release-fixture.mjs";
import { test } from "node:test";
import assert from "node:assert/strict";
import * as fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { spawnSync } from "node:child_process";
import {
  validateManifest,
  missingSettings,
  releaseVersion,
  createUpdater,
  UpdateError,
  fetchManifest,
  latestTag,
  run,
  withDirectoryLock,
  loadConfig,
} from "../updater.mjs";
import { provision } from "../setup.mjs";
const manifest = () => ({
  schema_version: 1,
  product: "yourspace",
  version: "v2.0.0",
  build_profile: "custom-acme",
  image: "registry/app@sha256:" + "a".repeat(64),
  changes: [{ description: "Fix search", needs_input: false }],
  settings: [],
  migrations: [],
});
function fixture(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "updater-test-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const base = path.join(root, "compose.json"),
    override = path.join(root, "updater-image.json"),
    config = path.join(root, "updater.json");
  fs.writeFileSync(base, '{"services":{}}');
  fs.writeFileSync(override, '{"services":{}}\n');
  const c = {
    product: "yourspace",
    services: ["web", "backup"],
    build_profile: "custom-acme",
    repository: "/trusted/releases",
    trusted_signers: ["A".repeat(40)],
    compose_files: [base, override],
    project_directory: root,
    override_file: override,
  };
  fs.writeFileSync(config, JSON.stringify(c));
  const f = {
    root,
    base,
    override,
    config,
    c,
    events: [],
    release: manifest(),
    resolved: {
      services: {
        web: { image: "registry/app:old" },
        backup: { image: "registry/app:old", profiles: ["maintenance"] },
      },
    },
    tags: ["v1.0.0", "v2.0.0"],
    installed: "v1.0.0",
    targetId: "target-image-id",
  };
  f.command = (args) => {
    f.events.push(args);
    if (args[0] === "docker" && args[1] === "compose") {
      if (args.includes("config"))
        return { stdout: JSON.stringify(f.resolved) };
      if (args.includes("ps"))
        return { stdout: args.at(-1) === "web" ? "container-id\n" : "" };
      if (args.includes("up")) return { stdout: "" };
    }
    if (args[1] === "container" && args[2] === "inspect")
      return {
        stdout: JSON.stringify([
          { Image: "old-image-id", State: { Running: true } },
        ]),
      };
    if (args[1] === "image" && args[2] === "inspect") {
      const target = args.at(-1) === f.release.image;
      return {
        stdout: JSON.stringify([
          {
            Id: target ? f.targetId : "old-image-id",
            RepoDigests: target
              ? []
              : ["registry/app@sha256:" + "b".repeat(64)],
            Config: {
              Labels: {
                "io.ecosystem.build-profile": "custom-acme",
                "org.opencontainers.image.version": target
                  ? "v2.0.0"
                  : f.installed,
              },
            },
          },
        ]),
      };
    }
    if (args[1] === "pull") return { stdout: "" };
    throw Error("Unexpected command " + args);
  };
  f.perform = ({
    confirm = () => "update yourspace v2.0.0",
    checkOnly = false,
    execute = f.command,
    fetch = (c, tag) => ({ ...f.release, version: tag }),
    lock = withDirectoryLock,
  } = {}) =>
    createUpdater({
      execute,
      tags: () => f.tags,
      fetch,
      lock,
      print: () => {},
    }).update(config, "v2.0.0", confirm, { checkOnly });
  return f;
}
const mutations = (f) =>
  f.events.some((e) => e[1] === "pull" || e.includes("up"));
test("exact custom profile and public defaults accepted", () => {
  const m = manifest();
  m.settings = [
    {
      name: "PORT",
      description: "Port",
      needs_input: false,
      default_description: "Product port",
    },
  ];
  validateManifest(m, "yourspace", "custom-acme");
  assert.deepEqual(
    missingSettings(
      { ...m, settings: [{ name: "PORT", needs_input: true }] },
      { web: { environment: { PORT: "" } } },
      ["web"],
    ),
    ["web: PORT"],
  );
});
for (const [field, value] of [
  ["build_profile", "standard"],
  ["image", "app:latest"],
  ["product", "yourwiki"],
  ["migrations", ["sql"]],
  [
    "settings",
    [{ name: "PORT", description: "Port", needs_input: true, kind: "file" }],
  ],
  ["changes", [{ description: "Fix", needs_input: "false" }]],
  [
    "settings",
    [
      {
        name: "PORT",
        description: "Port",
        needs_input: false,
        default_description: "",
      },
    ],
  ],
])
  test(`manifest refuses unsafe ${field} ${JSON.stringify(value)}`, () =>
    assert.throws(
      () =>
        validateManifest(
          { ...manifest(), [field]: value },
          "yourspace",
          "custom-acme",
        ),
      UpdateError,
    ));
test("stable semver uses exact prefix and integer precision", () => {
  for (const tag of [
    "v01.0.0",
    "v1.0",
    "v1.0.0-rc.1",
    "v1.0.0+build",
    "other-v1.0.0",
  ])
    assert.throws(() => releaseVersion({}, tag), UpdateError);
  assert.deepEqual(
    releaseVersion({ release_tag_prefix: "dash/v" }, "dash/v10.2.3"),
    [10n, 2n, 3n],
  );
});
test("cancel leaves all files untouched, no pull or recreation", async (t) => {
  const f = fixture(t),
    before = fs.readFileSync(f.override);
  assert.equal(await f.perform({ confirm: () => "no" }), false);
  assert.equal(mutations(f), false);
  assert.deepEqual(fs.readFileSync(f.override), before);
});
test("deploy persists all consumers, starts only active services and preserves permissions", async (t) => {
  const f = fixture(t);
  fs.chmodSync(f.override, 0o640);
  assert.equal(await f.perform(), true);
  const up = f.events.find((e) => e.includes("up"));
  for (const option of ["--no-deps", "--no-build", "--wait"])
    assert.ok(up.includes(option));
  assert.equal(up.at(-1), "web");
  assert.ok(!up.includes("backup"));
  assert.deepEqual(
    Object.keys(JSON.parse(fs.readFileSync(f.override)).services),
    ["web", "backup"],
  );
  assert.equal(fs.statSync(f.override).mode & 0o777, 0o640);
  assert.equal(fs.readFileSync(f.base, "utf8"), '{"services":{}}');
});
test("required missing settings refuse before confirmation", async (t) => {
  const f = fixture(t);
  f.release.settings = [
    { name: "SITE_URL", description: "URL", needs_input: true },
  ];
  await assert.rejects(
    f.perform({ confirm: () => assert.fail("Must not confirm") }),
    /required environment/,
  );
  assert.equal(mutations(f), false);
});
test("changed configuration during review refuses before pull", async (t) => {
  const f = fixture(t);
  await assert.rejects(
    f.perform({
      confirm: () => {
        f.resolved.services.web.environment = { CHANGED: "yes" };
        return "update yourspace v2.0.0";
      },
    }),
    /Installation changed/,
  );
  assert.equal(mutations(f), false);
});
test("unlisted image consumer refuses", async (t) => {
  const f = fixture(t);
  f.resolved.services.other = { image: "registry/app:old" };
  await assert.rejects(f.perform(), /Another service/);
  assert.equal(mutations(f), false);
});
test("configuration changing during pull refuses override replacement", async (t) => {
  const f = fixture(t),
    before = fs.readFileSync(f.override);
  await assert.rejects(
    f.perform({
      execute: (args) => {
        const result = f.command(args);
        if (args[1] === "pull")
          f.resolved.services.web.environment = { CHANGED: "yes" };
        return result;
      },
    }),
    /while pulling/,
  );
  assert.deepEqual(fs.readFileSync(f.override), before);
  assert.ok(!f.events.some((e) => e.includes("up")));
});
test("real concurrent directory flock refuses mutation", async (t) => {
  const f = fixture(t);
  await withDirectoryLock(f.root, async () => {
    await assert.rejects(f.perform(), /Another updater/);
  });
  assert.equal(mutations(f), false);
});
test("already running same digest is a no-op without prompt", async (t) => {
  const f = fixture(t);
  f.installed = "v2.0.0";
  f.targetId = "old-image-id";
  assert.equal(
    await f.perform({ confirm: () => assert.fail("Must not prompt") }),
    false,
  );
  assert.equal(mutations(f), false);
});
test("same version with different digest refuses", async (t) => {
  const f = fixture(t);
  f.installed = "v2.0.0";
  await assert.rejects(f.perform(), /digest differs/);
  assert.equal(mutations(f), false);
});
test("check aggregates intermediate signed releases without prompt or mutation", async (t) => {
  const f = fixture(t);
  f.tags = ["v1.0.0", "v1.5.0", "v2.0.0"];
  const fetched = [];
  assert.equal(
    await f.perform({
      checkOnly: true,
      confirm: () => assert.fail("No prompt"),
      fetch: (c, tag) => {
        fetched.push(tag);
        return {
          ...f.release,
          version: tag,
          settings: [
            { name: "REQUIRED", description: "Set", needs_input: true },
          ],
        };
      },
    }),
    false,
  );
  assert.deepEqual(fetched, ["v1.5.0", "v2.0.0"]);
  assert.equal(mutations(f), false);
});
test("intermediate required setting and untrusted release cannot be skipped", async (t) => {
  const f = fixture(t);
  f.tags = ["v1.0.0", "v1.5.0", "v2.0.0"];
  await assert.rejects(
    f.perform({
      fetch: (c, tag) => ({
        ...f.release,
        version: tag,
        settings:
          tag === "v1.5.0"
            ? [{ name: "INTERMEDIATE", description: "Set", needs_input: true }]
            : [],
      }),
    }),
    /v1.5.0: web: INTERMEDIATE/,
  );
  await assert.rejects(
    f.perform({
      fetch: () => {
        throw new UpdateError("unpinned key");
      },
    }),
    /unpinned/,
  );
  assert.equal(mutations(f), false);
});
test("required actions use one confirmation", async (t) => {
  const f = fixture(t);
  f.release.changes[0].needs_input = true;
  let prompts = 0;
  assert.equal(
    await f.perform({
      confirm: () => {
        prompts++;
        return "update yourspace v2.0.0";
      },
    }),
    true,
  );
  assert.equal(prompts, 1);
});
test("missing installed version and wrong target labels refuse deployment", async (t) => {
  const f = fixture(t);
  f.installed = undefined;
  await assert.rejects(f.perform(), /deploy a labelled image/);
  f.installed = "v1.0.0";
  await assert.rejects(
    f.perform({
      execute: (args) => {
        const result = f.command(args);
        if (args[1] === "image" && args.at(-1) === f.release.image) {
          const data = JSON.parse(result.stdout);
          data[0].Config.Labels["io.ecosystem.build-profile"] = "wrong";
          result.stdout = JSON.stringify(data);
        }
        return result;
      },
    }),
    /profile/,
  );
  assert.ok(!f.events.some((e) => e.includes("up")));
});
test("readiness failure keeps target digest and private recovery without secrets", async (t) => {
  const f = fixture(t);
  f.resolved.services.web.environment = { SECRET: "never-record-this" };
  await assert.rejects(
    f.perform({
      execute: (args) => {
        if (args.includes("up")) throw new UpdateError("failed");
        return f.command(args);
      },
    }),
    /Services requiring readiness inspection: web.*Recovery record:.*logs.*retry:/,
  );
  const recovery = f.override + ".recovery.json",
    record = JSON.parse(fs.readFileSync(recovery));
  assert.equal(record.previous_refs.web, "registry/app:old");
  assert.equal(
    record.previous_images["old-image-id"].repo_digests[0],
    "registry/app@sha256:" + "b".repeat(64),
  );
  assert.equal(
    fs.readFileSync(recovery, "utf8").includes("never-record-this"),
    false,
  );
  assert.equal(fs.statSync(recovery).mode & 0o777, 0o600);
  assert.equal(
    JSON.parse(fs.readFileSync(f.override)).services.web.image,
    f.release.image,
  );
});
test("raw subprocess failure hides stdout, stderr and interpolated secrets", () =>
  assert.throws(
    () => run(["sh", "-c", "echo super-secret; echo super-secret >&2; exit 1"]),
    (error) =>
      error instanceof UpdateError && !error.message.includes("super-secret"),
  ));
test("setup is idempotent, preserves env bytes/mode and rejects conflicting config", async (t) => {
  const f = fixture(t);
  fs.writeFileSync(path.join(f.root, ".env"), Buffer.from([65, 61, 255, 10]));
  fs.chmodSync(path.join(f.root, ".env"), 0o640);
  const args = [
    f.root,
    "https://releases.example.test/repo",
    "A".repeat(40),
    "updater:fixed",
    "yourspace",
    "web backup",
    "custom-acme",
    f.base,
    "fixture",
  ];
  fs.rmSync(f.config);
  const execute = () => ({ stdout: "PUBLIC KEY\n" });
  await provision(args, { execute, print: () => {} });
  const before = fs.readFileSync(path.join(f.root, ".env"));
  await provision(args, { execute, print: () => {} });
  assert.deepEqual(fs.readFileSync(path.join(f.root, ".env")), before);
  assert.equal(before[2], 255);
  assert.equal(fs.statSync(path.join(f.root, ".env")).mode & 0o777, 0o640);
  assert.equal(loadConfig(f.config).product, "yourspace");
  await assert.rejects(
    provision(
      [args[0], "https://different.example.test/repo", ...args.slice(2)],
      { execute, print: () => {} },
    ),
    /Existing updater.json differs/,
  );
});
test("real signed Git tag verifies pinned public export; unsigned and unpinned refuse", (t) => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "updater-signed-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const home = path.join(root, "gpg");
  fs.mkdirSync(home, { mode: 0o700 });
  const env = { ...process.env, GNUPGHOME: home };
  const command = (...args) => {
    const r = spawnSync(args[0], args.slice(1), { env, encoding: "utf8" });
    assert.equal(r.status, 0, r.stderr);
    return r.stdout;
  };
  command(
    "gpg",
    "--batch",
    "--pinentry-mode",
    "loopback",
    "--passphrase",
    "",
    "--quick-generate-key",
    "Updater Test <updater@example.test>",
    "ed25519",
    "sign",
    "0",
  );
  t.after(() =>
    spawnSync("gpgconf", ["--homedir", home, "--kill", "gpg-agent"]),
  );
  const fingerprint = command("gpg", "--with-colons", "--list-secret-keys")
    .split("\n")
    .find((l) => l.startsWith("fpr:"))
    .split(":")[9];
  const repo = path.join(root, "repo");
  command("git", "init", repo);
  for (const [key, value] of [
    ["user.email", "updater@example.test"],
    ["user.name", "Updater Test"],
    ["user.signingkey", fingerprint],
  ])
    command("git", "-C", repo, "config", key, value);
  const file = path.join(repo, "releases/yourspace/custom-acme.json");
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, JSON.stringify(manifest()));
  command("git", "-C", repo, "add", ".");
  command("git", "-C", repo, "commit", "-m", "Release");
  command("git", "-C", repo, "tag", "-s", "v2.0.0", "-m", "Signed release");
  command("git", "-C", repo, "tag", "v1.0.0");
  command("git", "-C", repo, "tag", "v10.0.0");
  command("git", "-C", repo, "tag", "v99.0.0-preview");
  const trust = path.join(root, "public");
  fs.mkdirSync(trust);
  fs.writeFileSync(
    path.join(trust, "release.asc"),
    command("gpg", "--armor", "--export", fingerprint),
  );
  const previous = process.env.GNUPGHOME;
  process.env.GNUPGHOME = trust;
  try {
    const c = {
      repository: repo,
      product: "yourspace",
      build_profile: "custom-acme",
      trusted_signers: [fingerprint],
    };
    assert.equal(fetchManifest(c, "v2.0.0").build_profile, "custom-acme");
    assert.throws(() => fetchManifest(c, "v1.0.0"), UpdateError);
    assert.throws(
      () =>
        fetchManifest({ ...c, trusted_signers: ["0".repeat(40)] }, "v2.0.0"),
      /pinned/,
    );
    assert.equal(latestTag(c), "v10.0.0");
    assert.deepEqual(fs.readdirSync(trust), ["release.asc"]);
  } finally {
    if (previous === undefined) delete process.env.GNUPGHOME;
    else process.env.GNUPGHOME = previous;
  }
});

function archiveFixture(t, useRealDownloader = false) {
  const f = fixture(t);
  const old = "build-000000000000-1-1",
    tag = fixtureTag;
  delete f.c.trusted_signers;
  Object.assign(f.c, {
    variant: "standalone",
    repository: "https://github.com/KernelPanica/YourSpace",
  });
  fs.writeFileSync(f.config, JSON.stringify(f.c));
  const image = "ghcr.io/kernelpanica/yourspace:" + tag + "-standalone";
  const release = {
    image,
    tag,
    sha256: "8".repeat(64),
    body: "Release notes",
    download(file) {
      fs.writeFileSync(file, "fixture");
    },
  };
  const execute = (args) => {
    if (args[1] === "image" && args[2] === "load") {
      f.events.push(args);
      return { stdout: "Loaded image: " + image + "\n" };
    }
    const result = f.command(args);
    if (args[1] === "image" && args[2] === "inspect") {
      const [info] = JSON.parse(result.stdout);
      Object.assign(info.Config.Labels, {
        "org.opencontainers.image.title": "YourSpace",
        "net.yws.installation-variant": "standalone",
        "org.opencontainers.image.version": old,
      });
      if (args.at(-1) === image) {
        info.Id = "new-id";
        if (f.wrongProfile)
          info.Config.Labels["io.ecosystem.build-profile"] = "different";
      }
      return { stdout: JSON.stringify([info]) };
    }
    return result;
  };
  return Object.assign(f, {
    release,
    apply: (confirm = () => "update yourspace " + tag, checkOnly = false) =>
      createUpdater({
        execute,
        github: useRealDownloader ? undefined : async () => release,
        print: () => {},
      }).update(f.config, tag, confirm, { checkOnly }),
  });
}
test("GitHub review and cancellation never download or change Compose", async (t) => {
  const f = archiveFixture(t);
  f.release.download = () => assert.fail("Unexpected download");
  assert.equal(await f.apply(undefined, true), false);
  assert.equal(await f.apply(() => ""), false);
  assert.equal(mutations(f), false);
});
test("A corrupt GitHub archive cannot reach Docker or change the installation", async (t) => {
  const f = archiveFixture(t, true);
  const remote = releaseFixture(f.c);
  const corrupted = Buffer.from(remote.archive);
  corrupted[corrupted.length - 1] ^= 1;
  remote.buffers.set(1, corrupted);
  t.mock.method(globalThis, "fetch", remote.fetcher);
  await assert.rejects(f.apply(), /SHA256 mismatch/);
  assert.ok(!f.events.some((args) => args.includes("load")));
  assert.deepEqual(JSON.parse(fs.readFileSync(f.override)), { services: {} });
  assert.equal(
    fs.readdirSync(f.root).some((name) => name.startsWith(".release-")),
    false,
  );
  assert.equal(mutations(f), false);
});
test("A GitHub image with incompatible storage profile is not deployed", async (t) => {
  const f = archiveFixture(t);
  f.wrongProfile = true;
  await assert.rejects(f.apply(), /build-profile/);
  assert.equal(mutations(f), false);
  assert.deepEqual(JSON.parse(fs.readFileSync(f.override)), { services: {} });
});
