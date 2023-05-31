import { defineConfig, devices } from "@playwright/test";
import configuration from "./src/configuration.json" assert { type: "json" };

export default defineConfig({
  testDir: "./test/e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  reporter: "html",
  projects: [
    {
      name: "chrome",
      use: { ...devices["Desktop Chrome"] },
    },

    {
      name: "firefox",
      use: { ...devices["Desktop Firefox"] },
    },

    {
      name: "safari",
      use: { ...devices["Desktop Safari"] },
    },
  ],
  use: {
    baseURL: `https://${configuration.domain}`,
  },
});
