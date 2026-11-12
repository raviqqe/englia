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
      index: "./src/index.ts",
      test: "./src/test.ts",
      validation: "./src/validation.ts",
    },
  },
});
