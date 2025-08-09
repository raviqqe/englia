import { defineConfig } from "@rslib/core";

export default defineConfig({
  lib: [
    {
      dts: true,
      format: "esm",
      output: {
        minify: true,
      },
    },
  ],
  source: {
    entry: {
      index: "./src/index.ts",
      infrastructure: "./src/infrastructure.ts",
      "infrastructure/edge": "./src/infrastructure/edge.ts",
      "infrastructure/node": "./src/infrastructure/node.ts",
      "infrastructure/node/extra": "./src/infrastructure/node/extra.ts",
      configuration: "./src/configuration.ts",
    },
  },
});
