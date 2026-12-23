import { defineConfig } from "@playwright/test";

export default defineConfig({
  globalSetup: "./prepare.mjs",
  testDir: "./tests",
  testMatch: /\d+-[a-z-]+\.spec\.tsx$/,
  use: {
    channel: process.env.PLAYWRIGHT_CHANNEL || "chrome",
    launchOptions: { args: ["--disable-gpu", "--disable-partial-raster"] },
    viewport: { width: 800, height: 560 },
    deviceScaleFactor: 1,
    locale: "en-US",
    timezoneId: "UTC",
    actionTimeout: 3000,
  },
  workers: 4,
  fullyParallel: true,
  forbidOnly: true,
  reporter: [["list"]],
});
