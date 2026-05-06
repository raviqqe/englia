import { tmpdir } from "node:os";
import { resolve } from "node:path";
import { pid } from "node:process";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    tsconfigPaths: true,
  },
  test: {
    benchmark: {
      include: ["bench/**/*.test.ts"],
    },
    environment: "jsdom",
    execArgv: [
      "--localstorage-file",
      resolve(tmpdir(), `vitest-${pid}-localstorage`),
    ],
    include: ["src/**/*.test.ts"],
    setupFiles: "src/test.ts",
  },
});
