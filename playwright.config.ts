import { defineConfig, devices } from "@playwright/test";
import configuration from "./src/configuration.json" assert { type: "json" };

export default defineConfig({
  testDir: "./playwright",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  reporter: "html",
  use: {
    baseURL: `https://${configuration.domain}`,
  },
  projects: [
    {
      name: "chrome",
      use: { ...devices["Desktop Chrome"] },
    },
    {
      name: "firefox",
      use: { ...devices["Desktop Firefox"] },
    },
    ...(process.env.CI
      ? []
      : [
          {
            name: "safari",
            use: { ...devices["Desktop Safari"] },
          },
        ]),
  ],
});
