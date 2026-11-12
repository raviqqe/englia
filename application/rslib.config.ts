import { defineConfig } from "@rslib/core";

export default defineConfig({
  lib: [
    {
      dts: true,
      format: "esm",
      output: {
        minify: true,
      },
      syntax: "esnext",
    },
  ],
  source: {
    entry: {
      configuration: "./src/configuration.ts",
      index: "./src/index.ts",
      infrastructure: "./src/infrastructure.ts",
      "infrastructure/edge": "./src/infrastructure/edge.ts",
      "infrastructure/node": "./src/infrastructure/node.ts",
      "infrastructure/node/extra": "./src/infrastructure/node/extra.ts",
    },
  },
});
