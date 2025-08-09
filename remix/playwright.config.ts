import configuration from "@dictionary/application/configuration";
import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  expect: { timeout: 60000 },
  forbidOnly: !!process.env.CI,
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
  testDir: "./playwright",
  use: {
    baseURL: `https://${configuration.domain.main}`,
  },
});
