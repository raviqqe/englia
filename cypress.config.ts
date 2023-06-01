import { defineConfig } from "cypress";
import configuration from "./src/configuration.json" assert { type: "json" };

export default defineConfig({
  e2e: {
    baseUrl: `https://${configuration.domain}`,
    supportFile: false,
  },
});
