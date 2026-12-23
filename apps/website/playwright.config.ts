import { defineConfig } from "@playwright/test";

const baseURL = "http://127.0.0.1:4381";
export default defineConfig({
  testDir: "tests",
  testMatch: /\d+-[a-z-]+\.spec\.ts$/,
  use: {
    baseURL,
    channel: process.env.PLAYWRIGHT_CHANNEL || "chrome",
    viewport: { width: 1366, height: 900 },
    colorScheme: "light",
    actionTimeout: 6000,
    screenshot: "only-on-failure",
  },
  fullyParallel: true,
  workers: 3,
  forbidOnly: true,
  reporter: "dot",
  webServer: {
    command: "astro preview --host 127.0.0.1 --port 4381 --ignore-lock",
    url: baseURL,
    env: { CI: "1" },
  },
});
