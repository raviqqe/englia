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
      edgeIndfrastructure: "./src/infrastructure/edge.ts",
      nodeIndfrastructure: "./src/infrastructure/node.ts",
      configuration: "./src/configuration.ts",
    },
  },
});
