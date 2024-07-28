import { defineConfig, devices } from "@playwright/test";
import * as configuration from "@dictionary/application/configuration";

export default defineConfig({
  testDir: "./playwright",
  expect: { timeout: 60000 },
  forbidOnly: !!process.env.CI,
  use: {
    baseURL: `https://${configuration.domain.main}`,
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
