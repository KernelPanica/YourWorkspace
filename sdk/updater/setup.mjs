#!/usr/bin/env node
import * as fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { isDeepStrictEqual } from "node:util";
import { fileURLToPath } from "node:url";
import {
  atomicWrite,
  run,
  requireCondition as require,
  withDirectoryLock,
} from "./updater.mjs";
export async function provision(
  args,
  {
    execute = run,
    keyFile = "/input-key",
    lock = withDirectoryLock,
    print = console.log,
  } = {},
) {
  const [
    directory,
    repo,
    signerInput,
    image,
    product,
    targets,
    profile,
    files,
    project,
  ] = args;
  require(args.length === 9, "Invalid setup arguments");
  const root = fs.realpathSync(directory),
    signer = signerInput.toUpperCase(),
    services = targets.split(" ");
  const inside = (p) => {
    const relative = path.relative(root, p);
    return (
      relative === "" ||
      (!relative.startsWith(".." + path.sep) &&
        relative !== ".." &&
        !path.isAbsolute(relative))
    );
  };
  require(/^[A-Za-z0-9][A-Za-z0-9._,-]*$/.test(profile) &&
    !profile.includes(
      "..",
    ), "Installed image needs its exact io.ecosystem.build-profile label.");
  require(/^(?:[A-F0-9]{40}|[A-F0-9]{64})$/.test(
    signer,
  ), "Supply a full OpenPGP fingerprint.");
  require(/^(https:\/\/|ssh:\/\/|git:\/\/)/.test(repo) ||
    (path.isAbsolute(repo) &&
      inside(fs.realpathSync(repo)) &&
      fs
        .statSync(repo)
        .isDirectory()), "Use a Git remote or a local test repository inside the installation.");
  require(/^[a-z0-9][a-z0-9_-]*$/.test(
    project,
  ), "Invalid Compose project name.");
  const override = path.join(root, "updater-image.json"),
    compose = files.split(",").filter((p) => p !== override);
  require(compose.length &&
    compose.every(
      (p) => path.isAbsolute(p) && inside(p) && fs.statSync(p).isFile(),
    ), "All active Compose files must be mounted inside this installation.");
  compose.push(override);
  require(compose.every(
    (p) => !p.includes(":"),
  ), "Compose file paths cannot contain the list separator.");
  await lock(root, async () => {
    const home = fs.mkdtempSync(path.join(os.tmpdir(), "updater-setup-"));
    let publicKey;
    try {
      const env = { ...process.env, GNUPGHOME: home };
      execute(["gpg", "--batch", "--quiet", "--import", keyFile], { env });
      publicKey = execute(["gpg", "--batch", "--armor", "--export", signer], {
        env,
      }).stdout;
      require(publicKey, "The supplied key does not match the pinned fingerprint.");
    } finally {
      fs.rmSync(home, { recursive: true, force: true });
    }
    const trust = path.join(root, "updater-trust"),
      config = {
        product,
        services,
        build_profile: profile,
        repository: repo,
        trusted_signers: [signer],
        compose_files: compose,
        project_directory: directory,
        override_file: override,
      },
      configPath = path.join(root, "updater.json");
    if (fs.existsSync(configPath))
      require(isDeepStrictEqual(
        JSON.parse(fs.readFileSync(configPath, "utf8")),
        config,
      ), "Existing updater.json differs. Review the existing configuration before replacing it.");
    if (fs.existsSync(override)) {
      const saved = JSON.parse(fs.readFileSync(override, "utf8"));
      require(saved &&
        typeof saved === "object" &&
        !Array.isArray(saved) &&
        Object.keys(saved).every((k) => k === "services") &&
        saved.services &&
        typeof saved.services === "object" &&
        !Array.isArray(saved.services) &&
        Object.entries(saved.services ?? {}).every(
          ([k, v]) =>
            services.includes(k) &&
            v &&
            typeof v === "object" &&
            !Array.isArray(v) &&
            Object.keys(v).length === 1 &&
            "image" in v,
        ), "Existing updater image override is incompatible.");
    }
    const dotenv = path.join(root, ".env");
    let previous = fs.readFileSync(dotenv);
    const start = Buffer.from("# BEGIN YourWorkspace updater\n"),
      end = Buffer.from("# END YourWorkspace updater\n");
    if (previous.includes(start) || previous.includes(end)) {
      const first = previous.indexOf(start),
        last = previous.indexOf(end);
      require(first >= 0 &&
        last > first &&
        previous.indexOf(start, first + start.length) < 0 &&
        previous.indexOf(end, last + end.length) <
          0, "Review malformed updater section in .env.");
      previous = Buffer.concat([
        previous.subarray(0, first),
        previous.subarray(last + end.length),
      ]);
    }
    const values = {
      YOURWORKSPACE_UPDATER_IMAGE: image,
      UPDATER_PROJECT_DIR: directory,
      UPDATER_TRUST_DIR: trust,
      COMPOSE_PROJECT_NAME: project,
      COMPOSE_FILE: compose.join(":"),
    };
    const quoted = (value) => {
      require(!/['\r\n\\]/.test(
        value,
      ), "Unsupported character in Compose setting.");
      return "'" + value + "'";
    };
    const block = Buffer.concat([
      start,
      Buffer.from(
        Object.entries(values)
          .map(([k, v]) => k + "=" + quoted(v) + "\n")
          .join(""),
      ),
      end,
    ]);
    fs.mkdirSync(trust, { recursive: true, mode: 0o700 });
    const write = (file, data) => {
      if (
        fs.existsSync(file) &&
        fs.readFileSync(file).equals(Buffer.from(data))
      )
        return;
      atomicWrite(file, data);
    };
    write(path.join(trust, "release.asc"), publicKey);
    if (!fs.existsSync(override)) write(override, '{"services":{}}\n');
    write(configPath, JSON.stringify(config, null, 2) + "\n");
    write(
      dotenv,
      Buffer.concat([
        previous,
        previous.length && previous.at(-1) !== 10
          ? Buffer.from("\n")
          : Buffer.alloc(0),
        block,
      ]),
    );
    print(
      `Configured ${product} (${profile}). Run: docker compose run --rm updater check`,
    );
  });
}
if (
  process.argv[1] &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)
)
  try {
    await provision(process.argv.slice(2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
