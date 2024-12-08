import { defineConfig } from "@rslib/core";

export default defineConfig({
  lib: [
    {
      bundle: false,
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
    },
  },
});
