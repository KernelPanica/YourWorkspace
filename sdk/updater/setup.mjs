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
  if (args[0] === "--github") return provisionGithub(args.slice(1), { lock, print });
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
const githubRepositories = {
  yourwiki: "https://github.com/KernelPanica/yourwiki",
  yourtask: "https://github.com/KernelPanica/YourTask",
  yourspace: "https://github.com/KernelPanica/YourSpace",
  yourdash: "https://github.com/KernelPanica/YourDash",
};

export async function provisionGithub(args, { lock = withDirectoryLock, print = console.log } = {}) {
  const [directory, repository, image, product, targets, profile, files, project, variant, service, tokenInput] = args;
  require(args.length === 10 || args.length === 11, "Invalid GitHub setup arguments");
  const root = fs.realpathSync(directory);
  const inside = (p) => { const r = path.relative(root, p); return r === "" || (!r.startsWith(".." + path.sep) && r !== ".." && !path.isAbsolute(r)); };
  require(githubRepositories[product] === repository, "Select a supported product GitHub repository.");
  require(["standalone", "space-dependant", "full-workspace"].includes(variant), "Installed image needs its net.yws.installation-variant label.");
  require(typeof profile === "string" && /^[A-Za-z0-9][A-Za-z0-9._,-]*$/.test(profile) && !profile.includes("..") && profile !== "<no value>", "Installed image needs its exact io.ecosystem.build-profile label.");
  require(/^[a-z0-9][a-z0-9_-]*$/.test(project), "Invalid Compose project name.");
  require(service === "updater" || service === `updater-${product}`, "Invalid updater service name.");
  const services = targets.split(" ");
  require(services.length && services.every(s => /^[a-zA-Z0-9][a-zA-Z0-9_-]*$/.test(s)), "Invalid product services.");
  require(typeof image === "string" && image.length && !/[\s$]/.test(image), "Supply an updater image reference.");
  const token = tokenInput ? fs.realpathSync(tokenInput) : undefined;
  if (token) {
    const stat = fs.statSync(token);
    require(stat.isFile() && stat.size > 0 && (stat.mode & 0o077) === 0, "GitHub token file must be a nonempty private file (chmod 600).");
    require(!inside(token), "Keep the GitHub token outside the installation directory to avoid exposing it through the installation mount.");
    require(!/[\r\n$]/.test(token), "Unsupported token file path.");
  }
  const override = path.join(root, `updater-${product}-image.json`);
  const serviceFile = path.join(root, `updater-${product}-compose.yaml`);
  const configPath = path.join(root, `updater-${product}.json`);
  const generated = p => /^updater-(yourwiki|yourtask|yourspace|yourdash)-(compose\.yaml|image\.json)$/.test(path.basename(p));
  const allFiles = [...new Set(files.split(","))].filter(p => p !== override && p !== serviceFile);
  const compose = [...allFiles.filter(p => !generated(p)), ...allFiles.filter(generated).sort()];
  require(compose.length && compose.every(p => path.isAbsolute(p) && inside(p) && fs.statSync(p).isFile() && !/[:\r\n$]/.test(p)), "All active Compose files must be mounted inside this installation.");
  compose.push(serviceFile, override);
  const config = { product, repository, variant, services, build_profile: profile, compose_files: compose, project_directory: root, override_file: override, ...(token ? { token_file: "/run/updater/github-token" } : {}) };
  await lock(root, async () => {
    if (fs.existsSync(configPath)) {
      const saved = JSON.parse(fs.readFileSync(configPath, "utf8"));
      require(isDeepStrictEqual({ ...saved, compose_files: compose }, config), "Existing product updater configuration differs. Review it before replacing it.");
    }
    const peers = [];
    for (const other of Object.keys(githubRepositories).filter(p => p !== product)) {
      const file = path.join(root, `updater-${other}.json`);
      if (!fs.existsSync(file)) continue;
      const saved = JSON.parse(fs.readFileSync(file, "utf8"));
      const otherOverride = path.join(root, `updater-${other}-image.json`);
      require(saved.product === other && saved.project_directory === root && saved.override_file === otherOverride && saved.variant && compose.includes(otherOverride), "Existing product updater configuration is incompatible.");
      peers.push([file, { ...saved, compose_files: [...compose.filter(p => p !== otherOverride), otherOverride] }]);
    }
    const write = (file, data) => { if (!fs.existsSync(file) || !fs.readFileSync(file).equals(Buffer.from(data))) atomicWrite(file, data); };
    // A distinct service avoids merging any legacy updater trust or secret mounts.
    const updater = { image, profiles: ["updater"], restart: "no", environment: { UPDATER_CONFIG: configPath }, volumes: [
      { type: "bind", source: "/var/run/docker.sock", target: "/var/run/docker.sock", bind: { create_host_path: false } },
      { type: "bind", source: root, target: root, bind: { create_host_path: false } },
      ...(token ? [{ type: "bind", source: token, target: "/run/updater/github-token", read_only: true, bind: { create_host_path: false } }] : []),
    ], stdin_open: true, tty: true };
    // A legacy updater service may exist. Its old volumes must not be inherited.
    const yaml = `services:\n  ${service}:\n    image: ${JSON.stringify(image)}\n    profiles: [updater]\n    restart: "no"\n    environment: !override ${JSON.stringify(updater.environment)}\n    volumes: !override ${JSON.stringify(updater.volumes)}\n    stdin_open: true\n    tty: true\n`;
    // Compose custom !override tags require YAML, even when other kit files are JSON.
    require(!fs.existsSync(override) || (() => { const v = JSON.parse(fs.readFileSync(override, "utf8")); return v && Object.keys(v).length === 1 && v.services && Object.entries(v.services).every(([s, value]) => services.includes(s) && value && Object.keys(value).length === 1 && typeof value.image === "string"); })(), "Existing updater image override is incompatible.");
    write(serviceFile, yaml);
    if (!fs.existsSync(override)) write(override, '{"services":{}}\n');
    write(configPath, JSON.stringify(config, null, 2) + "\n");
    for (const [file, peer] of peers) write(file, JSON.stringify(peer, null, 2) + "\n");
    const dotenv = path.join(root, ".env");
    let previous = fs.existsSync(dotenv) ? fs.readFileSync(dotenv) : Buffer.alloc(0);
    const start = Buffer.from("# BEGIN YourWorkspace GitHub updater\n"), end = Buffer.from("# END YourWorkspace GitHub updater\n");
    if (previous.includes(start) || previous.includes(end)) {
      const first = previous.indexOf(start), last = previous.indexOf(end);
      require(first >= 0 && last > first && previous.indexOf(start, first + start.length) < 0 && previous.indexOf(end, last + end.length) < 0, "Review malformed updater section in .env.");
      previous = Buffer.concat([previous.subarray(0, first), previous.subarray(last + end.length)]);
    }
    require(!compose.some(p => /['\\]/.test(p)), "Unsupported Compose setting path.");
    const block = Buffer.from(`COMPOSE_PROJECT_NAME='${project}'\nCOMPOSE_FILE='${compose.join(":")}'\n`);
    write(dotenv, Buffer.concat([previous, previous.length && previous.at(-1) !== 10 ? Buffer.from("\n") : Buffer.alloc(0), start, block, end]));
    print(`Configured ${product} (${variant}, ${profile}). Run: docker compose run --rm ${service} check`);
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
