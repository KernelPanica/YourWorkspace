import { defineConfig } from "@playwright/test";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

const suiteVersion = JSON.parse(
  readFileSync(new URL("../../package.json", import.meta.url), "utf8"),
).version;
const directory = resolve(
  process.env.SDK_STARTER_DIR ?? `dist/releases/v${suiteVersion}/starter/dist`,
);
if (!existsSync(resolve(directory, "index.html")))
  throw new Error("Build the release containing starter/dist first.");
const port = Number(process.env.SDK_STARTER_PORT ?? 4197);
if (!Number.isInteger(port) || port < 1024 || port > 65535)
  throw new Error("Invalid SDK_STARTER_PORT");
export default defineConfig({
  testDir: ".",
  workers: 1,
  reporter: "list",
  outputDir: resolve("dist/evidence/starter"),
  use: {
    baseURL: "http://127.0.0.1:" + port,
    launchOptions: {
      executablePath:
        process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ??
        (!process.env.CI && existsSync("/usr/bin/chromium")
          ? "/usr/bin/chromium"
          : undefined),
    },
  },
  webServer: {
    cwd: directory,
    command: `node "${resolve("starter/serve.mjs")}" --port ${port} --host 127.0.0.1 --directory .`,
    url: "http://127.0.0.1:" + port,
    reuseExistingServer: false,
    stdout: "ignore",
    stderr: "ignore",
  },
});
