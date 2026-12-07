import { env } from "node:process";
import configuration from "@dictionary/application/configuration";
import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  expect: { timeout: 60000 },
  forbidOnly: !!env.CI,
  projects: [
    {
      name: "chrome",
      use: devices["Desktop Chrome"],
    },
    {
      name: "firefox",
      use: devices["Desktop Firefox"],
    },
    ...(env.CI
      ? []
      : [
          {
            name: "safari",
            use: devices["Desktop Safari"],
          },
        ]),
  ],
  testDir: "./playwright",
  use: {
    // biome-ignore lint/style/useNamingConvention: External API
    baseURL: `https://${configuration.domain.main}`,
    serviceWorkers: "block",
  },
});
