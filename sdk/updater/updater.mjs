#!/usr/bin/env node
/** Interactive Docker Compose updates from GitHub archives or signed Git manifests. */
import { getRelease, resolveInstalled } from "./github.mjs";
import * as fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createHash, randomUUID } from "node:crypto";
import { spawn, spawnSync } from "node:child_process";
import { createInterface } from "node:readline/promises";
import { pathToFileURL } from "node:url";
export class UpdateError extends Error {}
export const requireCondition = (value, message) => {
  if (!value) throw new UpdateError(message);
};
const object = (value) =>
  value !== null && typeof value === "object" && !Array.isArray(value);
const text = (value) => typeof value === "string" && value.trim().length > 0;
const keys = (value, required, optional = []) =>
  object(value) &&
  required.every((key) => Object.hasOwn(value, key)) &&
  Object.keys(value).every((key) => [...required, ...optional].includes(key));
const readJson = (file) => JSON.parse(fs.readFileSync(file, "utf8"));
const equal = (a, b) => JSON.stringify(stable(a)) === JSON.stringify(stable(b));
function stable(value) {
  return Array.isArray(value)
    ? value.map(stable)
    : object(value)
      ? Object.fromEntries(
          Object.keys(value)
            .sort()
            .map((key) => [key, stable(value[key])]),
        )
      : value;
}
export function run(args, { cwd, check = true, env = process.env } = {}) {
  const result = spawnSync(args[0], args.slice(1), {
    cwd,
    env,
    encoding: "utf8",
    maxBuffer: 32 * 1024 * 1024,
  });
  if (result.error)
    throw new UpdateError(`${args[0]} ${args[1]} could not start`);
  if (check && result.status !== 0)
    throw new UpdateError(
      `${args[0]} ${args[1]} failed (exit ${result.status})`,
    );
  return {
    stdout: result.stdout,
    stderr: result.stderr,
    returncode: result.status,
  };
}
export function validateManifest(m, product, profile) {
  requireCondition(
    keys(m, [
      "schema_version",
      "product",
      "version",
      "build_profile",
      "image",
      "changes",
      "settings",
      "migrations",
    ]),
    "Unsupported manifest fields",
  );
  requireCondition(m.schema_version === 1, "Unsupported manifest version");
  requireCondition(m.product === product, "Release belongs to another product");
  requireCondition(
    m.build_profile === profile,
    "Release changes the installed build profile",
  );
  requireCondition(text(m.version), "Missing release version");
  requireCondition(
    typeof m.image === "string" &&
      /^[a-zA-Z0-9][a-zA-Z0-9._:/-]*@sha256:[0-9a-f]{64}$/.test(m.image),
    "Release image must use a sha256 digest",
  );
  requireCondition(
    Array.isArray(m.changes) && m.changes.length > 0,
    "Release must describe its changes",
  );
  for (const c of m.changes)
    requireCondition(
      keys(c, ["description", "needs_input"]) &&
        text(c.description) &&
        typeof c.needs_input === "boolean",
      "Invalid release change",
    );
  requireCondition(
    Array.isArray(m.migrations) && m.migrations.length === 0,
    "Migrations require a product-specific updater; refusing this release",
  );
  requireCondition(Array.isArray(m.settings), "Settings must be a list");
  const seen = new Set();
  for (const s of m.settings) {
    requireCondition(
      keys(s, ["name", "description", "needs_input"], ["default_description"]),
      "Unsupported setting type; only existing environment settings are supported",
    );
    requireCondition(
      typeof s.name === "string" &&
        /^[A-Z_][A-Z0-9_]*$/.test(s.name) &&
        !seen.has(s.name),
      "Invalid or duplicate setting name",
    );
    requireCondition(
      text(s.description) && typeof s.needs_input === "boolean",
      "Invalid setting review",
    );
    requireCondition(
      !Object.hasOwn(s, "default_description") ||
        (text(s.default_description) && s.default_description.length <= 500),
      "Invalid public setting default description",
    );
    seen.add(s.name);
  }
}
export function missingSettings(manifest, services, selected) {
  return manifest.settings
    .filter((s) => s.needs_input)
    .flatMap((s) =>
      selected
        .filter((service) => !services[service].environment?.[s.name])
        .map((service) => `${service}: ${s.name}`),
    );
}
export function loadConfig(file) {
  const c = readJson(file),
    fields = [
      "product",
      "services",
      "build_profile",
      "repository",
      ...(Object.hasOwn(c, "variant") ? ["variant"] : ["trusted_signers"]),
      "compose_files",
      "project_directory",
      "override_file",
    ];
  requireCondition(
    keys(
      c,
      fields,
      Object.hasOwn(c, "variant") ? ["token_file"] : ["release_tag_prefix"],
    ),
    "Config has missing or unsupported fields",
  );
  requireCondition(
    typeof c.product === "string" && /^[a-z][a-z0-9-]*$/.test(c.product),
    "Invalid product",
  );
  requireCondition(
    Array.isArray(c.services) &&
      c.services.length &&
      c.services.every(
        (s) => typeof s === "string" && /^[a-zA-Z0-9][a-zA-Z0-9_.-]*$/.test(s),
      ) &&
      new Set(c.services).size === c.services.length,
    "Invalid product service list",
  );
  requireCondition(
    typeof c.build_profile === "string" &&
      /^[A-Za-z0-9][A-Za-z0-9._,-]*$/.test(c.build_profile) &&
      !c.build_profile.includes(".."),
    "Missing exact build profile",
  );
  requireCondition(
    typeof c.repository === "string" &&
      /^(https:\/\/|ssh:\/\/|git:\/\/|\/)/.test(c.repository),
    "Repository must be a trusted HTTPS/SSH URL or absolute local path",
  );
  if (Object.hasOwn(c, "variant")) {
    requireCondition(
      ["standalone", "space-dependant", "full-workspace"].includes(c.variant),
      "Unsupported installation variant",
    );
    requireCondition(
      !c.token_file ||
        (typeof c.token_file === "string" && path.isAbsolute(c.token_file)),
      "Expected an absolute token path",
    );
  } else
    requireCondition(
      Array.isArray(c.trusted_signers) &&
        c.trusted_signers.length &&
        c.trusted_signers.every(
          (s) =>
            typeof s === "string" &&
            /^(?:[A-Fa-f0-9]{40}|[A-Fa-f0-9]{64})$/.test(s),
        ),
      "Pin full OpenPGP signing fingerprints",
    );
  requireCondition(
    Array.isArray(c.compose_files) &&
      c.compose_files.length &&
      c.compose_files.every(
        (s) =>
          typeof s === "string" &&
          path.isAbsolute(s) &&
          fs.statSync(s).isFile(),
      ),
    "Compose files must be existing absolute paths",
  );
  requireCondition(
    typeof c.project_directory === "string" &&
      path.isAbsolute(c.project_directory) &&
      fs.statSync(c.project_directory).isDirectory(),
    "Invalid project directory",
  );
  requireCondition(
    c.override_file === c.compose_files.at(-1),
    "Persistent override must be the final Compose file",
  );
  const override = readJson(c.override_file);
  requireCondition(
    keys(override, [], ["services"]) && object(override.services ?? {}),
    "Override must be a dedicated JSON services file",
  );
  requireCondition(
    Object.entries(override.services ?? {}).every(
      ([s, v]) => c.services.includes(s) && keys(v, ["image"]),
    ),
    "Override may only contain product service images",
  );
  return c;
}
function temporary(prefix, callback) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), prefix));
  try {
    return callback(dir);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}
export function repositoryRun(c, args, execute = run) {
  if (!c.repository.startsWith("/")) return execute(args);
  return temporary("updater-git-config-", (dir) => {
    const file = path.join(dir, "gitconfig"),
      repo = fs.realpathSync(c.repository);
    for (const p of [repo, path.join(repo, ".git")])
      execute(["git", "config", "--file", file, "--add", "safe.directory", p]);
    return execute(args, {
      env: {
        ...process.env,
        GIT_CONFIG_GLOBAL: file,
        GIT_CONFIG_NOSYSTEM: "1",
      },
    });
  });
}
export function releaseVersion(c, tag) {
  const prefix = Object.hasOwn(c, "release_tag_prefix")
    ? c.release_tag_prefix
    : "v";
  requireCondition(
    typeof prefix === "string" &&
      /^[A-Za-z0-9._/-]*$/.test(prefix) &&
      !prefix.includes(".."),
    "Invalid release tag prefix",
  );
  const escaped = prefix.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match =
    typeof tag === "string" &&
    new RegExp(
      `^${escaped}(0|[1-9][0-9]*)\\.(0|[1-9][0-9]*)\\.(0|[1-9][0-9]*)$`,
    ).exec(tag);
  requireCondition(
    match,
    `Release version must be ${prefix}MAJOR.MINOR.PATCH (stable semver)`,
  );
  return match.slice(1).map(BigInt);
}
const compare = (a, b) => {
  for (let i = 0; i < 3; i++) {
    if (a[i] < b[i]) return -1;
    if (a[i] > b[i]) return 1;
  }
  return 0;
};
export function releaseTags(c, execute = run) {
  releaseVersion(c, (c.release_tag_prefix ?? "v") + "0.0.0");
  const refs = repositoryRun(
    c,
    ["git", "ls-remote", "--tags", "--refs", "--", c.repository],
    execute,
  ).stdout;
  const tags = new Set();
  for (const line of refs.split(/\r?\n/)) {
    const fields = line.trim().split(/\s+/);
    if (fields.length !== 2 || !fields[1].startsWith("refs/tags/")) continue;
    const tag = fields[1].slice(10);
    try {
      releaseVersion(c, tag);
      tags.add(tag);
    } catch (error) {
      if (!(error instanceof UpdateError)) throw error;
    }
  }
  requireCondition(tags.size, "No stable semver release tags found");
  return [...tags].sort((a, b) =>
    compare(releaseVersion(c, a), releaseVersion(c, b)),
  );
}
export const latestTag = (c, execute = run) => releaseTags(c, execute).at(-1);
export function fetchManifest(c, tag, execute = run) {
  requireCondition(
    typeof tag === "string" &&
      /^[a-zA-Z0-9][a-zA-Z0-9._/-]*$/.test(tag) &&
      !tag.includes("..") &&
      !/[/.]$/.test(tag),
    "Invalid release tag",
  );
  return temporary("product-update-", (dir) => {
    execute(["git", "init", "--bare", dir]);
    repositoryRun(
      c,
      [
        "git",
        "-C",
        dir,
        "fetch",
        "--no-tags",
        "--depth=1",
        "--",
        c.repository,
        `refs/tags/${tag}:refs/tags/candidate`,
      ],
      execute,
    );
    const trust = path.join(dir, "trust");
    fs.mkdirSync(trust, { mode: 0o700 });
    const source = process.env.GNUPGHOME ?? "/trust";
    for (const name of ["pubring.kbx", "pubring.gpg", "trustdb.gpg"])
      if (fs.existsSync(path.join(source, name)))
        fs.copyFileSync(path.join(source, name), path.join(trust, name));
    const env = {
      ...process.env,
      GNUPGHOME: trust,
      GIT_CONFIG_GLOBAL: "/dev/null",
      GIT_CONFIG_NOSYSTEM: "1",
    };
    for (const name of fs.readdirSync(source))
      if (name.endsWith(".asc"))
        execute(["gpg", "--batch", "--import", path.join(source, name)], {
          env,
        });
    const verified = execute(
      ["git", "-C", dir, "verify-tag", "--raw", "candidate"],
      { env },
    );
    const fingerprints = [];
    for (const line of verified.stderr.split(/\r?\n/))
      if (line.startsWith("[GNUPG:] VALIDSIG ")) {
        const fields = line.split(/\s+/);
        fingerprints.push(fields[2], fields.at(-1));
      }
    requireCondition(
      fingerprints.some((s) =>
        c.trusted_signers.some((pin) => pin.toUpperCase() === s.toUpperCase()),
      ),
      "Tag was not signed by a pinned OpenPGP key",
    );
    let result = execute(
      [
        "git",
        "-C",
        dir,
        "show",
        `candidate:releases/${c.product}/${c.build_profile}.json`,
      ],
      { check: false },
    );
    if (result.returncode)
      result = execute([
        "git",
        "-C",
        dir,
        "show",
        `candidate:releases/${c.product}.json`,
      ]);
    const manifest = JSON.parse(result.stdout);
    validateManifest(manifest, c.product, c.build_profile);
    requireCondition(
      manifest.version === tag,
      "Manifest version must equal the signed tag",
    );
    return manifest;
  });
}
const composeArgs = (c, args) => [
  "docker",
  "compose",
  "--project-directory",
  c.project_directory,
  ...c.compose_files.flatMap((p) => ["-f", p]),
  "--profile",
  "*",
  ...args,
];
const quote = (s) =>
  /^[A-Za-z0-9_@%+=:,./-]+$/.test(s)
    ? s
    : "'" + s.replaceAll("'", "'\"'\"'") + "'";
export const composeCommand = (c, ...args) =>
  composeArgs(c, args).map(quote).join(" ");
export function atomicWrite(file, data, { privateMode = false } = {}) {
  const owner = fs.existsSync(file) ? fs.statSync(file) : undefined;
  const tmp = path.join(path.dirname(file), ".update-" + randomUUID());
  let fd;
  try {
    fd = fs.openSync(
      tmp,
      "wx",
      privateMode ? 0o600 : (owner?.mode ?? 0o600) & 0o777,
    );
    fs.fchmodSync(fd, privateMode ? 0o600 : (owner?.mode ?? 0o600) & 0o777);
    if (
      owner &&
      (owner.uid !== process.getuid() || owner.gid !== process.getgid())
    )
      fs.fchownSync(fd, owner.uid, owner.gid);
    fs.writeFileSync(fd, data);
    fs.fsyncSync(fd);
    fs.closeSync(fd);
    fd = undefined;
    fs.renameSync(tmp, file);
  } finally {
    if (fd !== undefined) fs.closeSync(fd);
    fs.rmSync(tmp, { force: true });
  }
}
/** flock holds the installation directory inode, matching existing Linux installations. */
export async function withDirectoryLock(directory, callback) {
  const child = spawn(
    "flock",
    ["-n", directory, "sh", "-c", 'printf "locked\\n"; cat >/dev/null'],
    { stdio: ["pipe", "pipe", "pipe"] },
  );
  const exited = new Promise((resolve) => {
    child.once("error", () => resolve(-1));
    child.once("exit", (code) => resolve(code));
  });
  let ready = false;
  try {
    await new Promise((resolve, reject) => {
      child.stdout.once("data", () => {
        ready = true;
        resolve();
      });
      child.once("error", () =>
        reject(new UpdateError("Cannot start installation directory lock")),
      );
      child.once("exit", () => {
        if (!ready)
          reject(
            new UpdateError(
              "Another updater is applying changes to this installation",
            ),
          );
      });
    });
    return await callback();
  } finally {
    child.stdin.end();
    await exited;
  }
}
export function createUpdater({
  execute = run,
  tags = releaseTags,
  fetch = fetchManifest,
  github = getRelease,
  lock = withDirectoryLock,
  print = console.log,
} = {}) {
  const compose = (c, ...args) => execute(composeArgs(c, args));
  const inspect = (kind, value) => {
    const data = JSON.parse(execute(["docker", kind, "inspect", value]).stdout);
    requireCondition(
      Array.isArray(data) && data.length === 1,
      `Cannot inspect ${kind}`,
    );
    return data[0];
  };
  const profileCheck = (image, profile) =>
    requireCondition(
      image.Config?.Labels?.["io.ecosystem.build-profile"] === profile,
      "Image build-profile label is missing or differs from the installed profile",
    );
  function verifyProduct(c, image) {
    const labels = image.Config?.Labels;
    requireCondition(
      labels?.["net.yws.installation-variant"] === c.variant &&
        labels?.["org.opencontainers.image.title"]?.toLowerCase() === c.product,
      "Product or installation variant mismatch",
    );
  }
  function snapshot(c) {
    const resolved = JSON.parse(
        compose(c, "config", "--format", "json").stdout,
      ),
      services = resolved.services ?? {};
    requireCondition(
      c.services.every((s) => s in services),
      "Configured product service is absent from Compose",
    );
    const images = new Set(c.services.map((s) => services[s].image));
    requireCondition(
      !images.has(undefined) && !images.has(null),
      "Every product service must use a prebuilt image",
    );
    requireCondition(
      images.size === 1,
      "Product services with different images require a product-specific updater",
    );
    requireCondition(
      !Object.entries(services).some(
        ([s, v]) => !c.services.includes(s) && images.has(v.image),
      ),
      "Another service shares the image; include all product-owned consumers",
    );
    const active = [],
      identities = {};
    for (const service of c.services)
      for (const id of compose(c, "ps", "--all", "--quiet", service)
        .stdout.split(/\s+/)
        .filter(Boolean)) {
        const container = inspect("container", id);
        if (container.State?.Running) {
          requireCondition(
            !container.State.Paused && !container.State.Restarting,
            "Product service is paused or restarting",
          );
          const current = inspect("image", container.Image);
          profileCheck(current, c.build_profile);
          if (c.variant) verifyProduct(c, current);
          active.push(service);
          identities[id] = container.Image;
        }
      }
    requireCondition(active.length, "No selected product services are running");
    const fingerprint = createHash("sha256")
      .update(JSON.stringify(stable([resolved, identities])))
      .digest("hex");
    return { services, active: [...new Set(active)], fingerprint, identities };
  }
  function installedVersion(c, identities) {
    const versions = new Set();
    for (const id of new Set(Object.values(identities))) {
      const version = inspect("image", id).Config?.Labels?.[
        "org.opencontainers.image.version"
      ];
      requireCondition(
        version,
        "Installed image lacks org.opencontainers.image.version; deploy a labelled image before using the updater",
      );
      releaseVersion(c, version);
      versions.add(version);
    }
    requireCondition(
      versions.size === 1,
      "Running product services have different release versions",
    );
    return [...versions][0];
  }
  function readinessFailures(c, active) {
    const failed = [];
    try {
      for (const service of active) {
        const ids = compose(c, "ps", "--all", "--quiet", service)
          .stdout.split(/\s+/)
          .filter(Boolean);
        if (!ids.length) failed.push(service);
        for (const id of ids) {
          const s = inspect("container", id).State ?? {};
          if (
            !s.Running ||
            s.Paused ||
            s.Restarting ||
            (s.Health?.Status ?? "healthy") !== "healthy"
          )
            failed.push(service);
        }
      }
    } catch {
      return active;
    }
    return failed.length ? [...new Set(failed)] : active;
  }
  function recordRecovery(c, services, active, identities, tag, target) {
    const file = c.override_file + ".recovery.json",
      previous_images = {};
    for (const id of new Set(Object.values(identities))) {
      const image = inspect("image", id);
      previous_images[id] = {
        id: image.Id ?? id,
        repo_digests: image.RepoDigests ?? [],
      };
    }
    requireCondition(
      Object.keys(previous_images).length === 1,
      "Running consumers have different image IDs; reconcile them before updating",
    );
    const old = Object.values(previous_images)[0],
      ref = old.repo_digests[0] ?? old.id;
    const record = {
      rollback_override: {
        services: Object.fromEntries(
          c.services.map((s) => [s, { image: ref }]),
        ),
      },
      product: c.product,
      target_tag: tag,
      target_image: target,
      previous_override: readJson(c.override_file),
      previous_refs: Object.fromEntries(
        c.services.map((s) => [s, services[s].image]),
      ),
      previous_containers: identities,
      previous_images,
      active_services: active,
    };
    atomicWrite(file, JSON.stringify(record, null, 2) + "\n", {
      privateMode: true,
    });
    return file;
  }
  async function githubPlan(c, tag, imageId, services) {
    const image = inspect("image", imageId);
    const ref = services[c.services[0]].image;
    const prefix = "ghcr.io/kernelpanica/" + c.product;
    const versionRef = (v) => prefix + ":" + v + "-" + c.variant;
    const release = await github(c, tag);
    const match = /:(build-[a-f0-9]{12}-[1-9]\d*-[1-9]\d*)-/.exec(ref);
    let installed = image.Config.Labels["org.opencontainers.image.version"];
    if (match && ref === versionRef(match[1])) {
      requireCondition(
        inspect("image", ref).Id === imageId,
        "Configured release tag is not the running image",
      );
      installed = match[1];
    } else if (ref === prefix + ":" + c.variant) {
      // A moving alias may already point to a later build. Identify the running image by its immutable digest.
      const digests = (image.RepoDigests ?? []).filter((value) =>
        value.startsWith(prefix + "@sha256:"),
      );
      requireCondition(
        digests.length === 1,
        "Pin the installed image by release tag or digest first",
      );
      installed =
        digests[0] === release.digestRef
          ? release.tag
          : await resolveInstalled(c, digests[0]);
    } else if (ref.startsWith(prefix + "@sha256:")) {
      requireCondition(
        image.RepoDigests?.includes(ref),
        "Installed image differs from Compose digest",
      );
      installed =
        ref === release.digestRef
          ? release.tag
          : await resolveInstalled(c, ref);
    }
    const version = (v) => {
      const parsed = /^build-[0-9a-f]{12}-([1-9]\d*)-([1-9]\d*)$/.exec(v);
      requireCondition(
        parsed,
        "Cannot establish the installed build. Pin its published version tag or digest first.",
      );
      return [BigInt(parsed[1]), BigInt(parsed[2])];
    };
    const [run, attempt] = version(installed),
      [next, retry] = version(release.tag);
    print(
      "Product: " +
        c.product +
        " (" +
        c.variant +
        ")\nInstalled release: " +
        installed +
        "\nRelease: " +
        release.tag,
    );
    if (installed === release.tag) {
      requireCondition(
        image.RepoDigests?.includes(release.digestRef) ||
          inspect("image", release.image).Id === imageId,
        "Installed image differs from its release tag",
      );
      print("Up to date; installation unchanged.");
      return null;
    }
    requireCondition(
      next > run || (next === run && retry > attempt),
      "Downgrades require a separately reviewed manual deployment",
    );
    print("Archive SHA256: " + release.sha256);
    return release;
  }
  async function loadArchive(c, release) {
    const dir = fs.mkdtempSync(path.join(c.project_directory, ".release-"));
    try {
      const file = path.join(dir, "image.tar.gz");
      await release.download(file);
      print("Verified archive size and SHA256. Loading Docker image.");
      const result = execute(["docker", "image", "load", "--input", file]);
      requireCondition(
        result.stdout
          .split(/\r?\n/)
          .some((line) => line === "Loaded image: " + release.image),
        "Archive did not load the expected Docker tag",
      );
      const loaded = inspect("image", release.image);
      verifyProduct(c, loaded);
      profileCheck(loaded, c.build_profile);
      return loaded.Id;
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  }
  async function update(configPath, tag, confirm, { checkOnly = false } = {}) {
    const c = loadConfig(configPath),
      { services, active, fingerprint, identities } = snapshot(c);
    requireCondition(
      new Set(Object.values(identities)).size === 1,
      "Running consumers have different image IDs; reconcile them before updating",
    );
    let releases, manifest, archive;
    if (c.variant) {
      try {
        archive = await githubPlan(
          c,
          tag,
          Object.values(identities)[0],
          services,
        );
      } catch (error) {
        throw new UpdateError(error.message);
      }
      if (!archive) return false;
      tag = archive.tag;
      const description = (archive.body || "No release notes supplied.")
        .replace(/[\x00-\x09\x0b-\x1f\x7f-\x9f]/g, " ")
        .slice(0, 8000);
      manifest = {
        version: tag,
        image: archive.image,
        changes: [{ description, needs_input: false }],
        settings: [],
      };
      releases = [manifest];
    } else {
      const installed = installedVersion(c, identities),
        available = tags(c, execute);
      tag ??= available.at(-1);
      const targetVersion = releaseVersion(c, tag),
        currentVersion = releaseVersion(c, installed);
      requireCondition(
        compare(targetVersion, currentVersion) >= 0,
        "Downgrades require a separately reviewed manual deployment",
      );
      requireCondition(
        available.includes(tag),
        "Requested stable release tag is absent from the repository",
      );
      print(
        `Product: ${c.product}\nInstalled release: ${installed}\nRelease: ${tag}\nBuild profile: ${c.build_profile}`,
      );
      if (compare(targetVersion, currentVersion) === 0) {
        const manifest = fetch(c, tag, execute),
          target = inspect("image", manifest.image);
        requireCondition(
          target.Id &&
            Object.values(identities).every((id) => id === target.Id),
          "Installed version matches target but its image digest differs; investigate the installation manually",
        );
        print(
          "Up to date; this release digest is already running. Installation unchanged.",
        );
        return false;
      }
      ((releases = available
        .filter(
          (t) =>
            compare(releaseVersion(c, t), currentVersion) > 0 &&
            compare(releaseVersion(c, t), targetVersion) <= 0,
        )
        .map((t) => fetch(c, t, execute))),
        (manifest = releases.at(-1)));
    }
    print("Installed image: " + services[c.services[0]].image);
    print("Target image: " + manifest.image);
    print("Running services to recreate: " + active.join(", "));
    const missing = [],
      actions = [];
    for (const release of releases) {
      print(`Release ${release.version}:`);
      for (const change of release.changes) {
        print(
          archive
            ? change.description
            : `  - ${change.description} (needs_input=${change.needs_input})`,
        );
        if (change.needs_input) actions.push(change.description);
      }
      for (const s of release.settings) {
        print(
          `  - ${s.name}: ${s.description} (needs_input=${s.needs_input}; values hidden)`,
        );
        if ("default_description" in s)
          print("    Public default: " + s.default_description);
      }
      missing.push(
        ...missingSettings(release, services, active).map(
          (item) => `${release.version}: ${item}`,
        ),
      );
    }
    if (missing.length)
      print("Required settings missing: " + missing.join(", "));
    if (checkOnly) {
      print(
        "Check complete; installation unchanged. No images pulled or services recreated.",
      );
      return false;
    }
    requireCondition(
      !missing.length,
      "Set required environment settings in your existing configuration and rerun: " +
        missing.join(", "),
    );
    if (actions.length)
      print(
        "ACTION REQUIRED: Complete all needs_input actions above before approving deployment.",
      );
    if (
      (await confirm(`Type "update ${c.product} ${tag}" to deploy: `)) !==
      `update ${c.product} ${tag}`
    ) {
      print("Cancelled; installation unchanged.");
      return false;
    }
    const unchanged = (message) =>
      requireCondition(
        equal(loadConfig(configPath), c) &&
          snapshot(c).fingerprint === fingerprint,
        message,
      );
    unchanged("Installation changed during review; rerun update");
    await lock(c.project_directory, async () => {
      unchanged("Installation changed during review; rerun update");
      let loadedId;
      if (archive) {
        try {
          loadedId = await loadArchive(c, archive);
        } catch (error) {
          throw new UpdateError(error.message);
        }
      } else execute(["docker", "pull", manifest.image]);
      const target = inspect("image", manifest.image);
      profileCheck(target, c.build_profile);
      requireCondition(
        archive
          ? loadedId && target.Id === loadedId
          : target.Config?.Labels?.["org.opencontainers.image.version"] === tag,
        "Target image version label differs from signed release",
      );
      unchanged("Installation changed while pulling; rerun update");
      const recovery = recordRecovery(
        c,
        services,
        active,
        identities,
        tag,
        manifest.image,
      );
      atomicWrite(
        c.override_file,
        JSON.stringify(
          {
            services: Object.fromEntries(
              c.services.map((s) => [s, { image: manifest.image }]),
            ),
          },
          null,
          2,
        ) + "\n",
      );
      try {
        compose(
          c,
          "up",
          "--detach",
          "--no-deps",
          "--no-build",
          "--pull",
          "never",
          "--wait",
          "--wait-timeout",
          "120",
          ...active,
        );
        if (archive) {
          const after = snapshot(c);
          requireCondition(
            active.every((name) => after.active.includes(name)) &&
              Object.values(after.identities).every((id) => id === loadedId),
            "Unexpected deployment image",
          );
        }
      } catch (error) {
        if (!(error instanceof UpdateError)) throw error;
        const affected = readinessFailures(c, active).join(", ");
        throw new UpdateError(
          `Deployment/readiness failed. Services requiring readiness inspection: ${affected}. Target digest remains in the override. Recovery record: ${recovery}. Inspect with: ${composeCommand(c, "logs", "--tail", "100", ...active)}. After correcting the cause, retry: ${composeCommand(c, "up", "--detach", "--no-deps", "--no-build", "--pull", "never", "--wait", ...active)}. To restore previous images manually, restore rollback_override from the recovery record into the configured override file, then run the same retry command; preserve data volumes. No automatic rollback was performed.`,
        );
      }
    });
    print(
      "Update deployed. Compose readiness passed (healthy when a healthcheck exists, otherwise running). Persistent override keeps this release on subsequent compose up.",
    );
    return true;
  }
  return { update, snapshot };
}
export async function main(args = process.argv.slice(2)) {
  try {
    if (args.includes("--help") || args.includes("-h")) {
      console.log("Usage: update [check|update] [--config FILE] [TAG]");
      return 0;
    }
    let checkOnly = false;
    if (["update", "check"].includes(args[0]))
      checkOnly = args.shift() === "check";
    let config = process.env.UPDATER_CONFIG ?? "/installation/updater.json",
      tag;
    for (let i = 0; i < args.length; i++) {
      if (args[i] === "--config") {
        requireCondition(args[i + 1], "Missing --config path");
        config = args[++i];
      } else if (args[i].startsWith("--config=")) config = args[i].slice(9);
      else if (!args[i].startsWith("-") && tag === undefined) tag = args[i];
      else
        throw new UpdateError(
          "Usage: update [check|update] [--config FILE] [TAG]",
        );
    }
    const updater = createUpdater();
    await updater.update(
      config,
      tag,
      async (prompt) => {
        const reader = createInterface({
          input: process.stdin,
          output: process.stdout,
        });
        try {
          process.stdout.write(prompt);
          return await new Promise((resolve, reject) => {
            reader.once("line", resolve);
            reader.once("close", () =>
              reject(
                new UpdateError(
                  "Confirmation input ended; installation unchanged",
                ),
              ),
            );
          });
        } finally {
          reader.close();
        }
      },
      { checkOnly },
    );
    return 0;
  } catch (error) {
    const message =
      error instanceof UpdateError
        ? error.message
        : "Invalid configuration or operating-system failure";
    console.error("Update refused: " + message);
    return 1;
  }
}
if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href
)
  process.exitCode = await main();
