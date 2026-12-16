import { defineConfig } from "@playwright/test";
import { existsSync } from "node:fs";

const chromium = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ??
  (existsSync("/usr/bin/chromium") && !process.env.CI ? "/usr/bin/chromium" : undefined);
export default defineConfig({
  testDir: "./tests/browser",
  outputDir: "./dist/evidence/browser",
  workers: 1,
  use: {
    baseURL: "http://127.0.0.1:6106",
    launchOptions: chromium ? { executablePath: chromium } : {},
    trace: "retain-on-failure",
  },
  webServer: {
    command: "npm exec -- vite preview --outDir dist/storybook --host 127.0.0.1 --port 6106 --strictPort",
    url: "http://127.0.0.1:6106/index.json",
    reuseExistingServer: false,
  },
});
