import { execFileSync } from "node:child_process";
import {
  copyFileSync,
  cpSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

// Build against the release archives in isolation. Keep both editable sources and offline assets.
export function packStarter(root, destination, archives) {
  const scratch = mkdtempSync(join(tmpdir(), "yourworkspace-starter-"));
  const app = join(scratch, "starter");
  try {
    cpSync(join(root, "starter"), app, { recursive: true });
    const suite = JSON.parse(readFileSync(join(root, "package.json"), "utf8"));
    const dependencies = {
      react: suite.dependencies.react,
      "react-dom": suite.dependencies["react-dom"],
    };
    for (const name of ["core", "tokens", "ui"]) {
      const file = archives.find((path) =>
        path.startsWith("yourworkspace-" + name + "-"),
      );
      if (!file) throw new Error("Missing package for starter: " + name);
      dependencies["@yourworkspace/" + name] = "file:../" + file;
      copyFileSync(join(destination, file), join(scratch, file));
    }
    const devDependencies = Object.fromEntries(
      ["typescript", "vite", "@types/react", "@types/react-dom"].map((name) => [
        name,
        suite.devDependencies[name],
      ]),
    );
    const manifest = {
      name: "yourworkspace-starter",
      version: suite.version,
      private: true,
      type: "module",
      scripts: {
        build: "tsc --noEmit && vite build --base=./",
        dev: "vite --host 127.0.0.1",
      },
      dependencies,
      devDependencies,
    };
    writeFileSync(
      join(app, "package.json"),
      JSON.stringify(manifest, null, 2) + "\n",
    );
    const options = {
      cwd: app,
      stdio: "inherit",
      env: {
        ...process.env,
        npm_config_cache:
          process.env.npm_config_cache || join(root, ".local/npm-cache"),
      },
    };
    execFileSync(
      "npm",
      ["install", "--no-audit", "--no-fund", "--prefer-offline"],
      options,
    );
    execFileSync("npm", ["run", "build"], options);
    const notices = join(app, "dist/THIRD-PARTY-NOTICES.md");
    const fonts = join(app, "node_modules/@yourworkspace/tokens/dist/fonts");
    writeFileSync(notices, readFileSync(notices, "utf8") + "\n\n# Raleway font license\n\n" +
      readFileSync(join(fonts, "raleway-OFL.txt"), "utf8"));
    rmSync(join(app, "node_modules"), { recursive: true });
    cpSync(app, join(destination, "starter"), { recursive: true });
  } finally {
    rmSync(scratch, { recursive: true, force: true });
  }
}
