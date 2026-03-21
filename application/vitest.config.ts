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
    include: ["src/**/*.test.ts"],
    setupFiles: "src/test.ts",
  },
});
