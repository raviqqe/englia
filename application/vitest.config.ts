import tsconfigPaths from "vite-tsconfig-paths";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [tsconfigPaths()],
  test: {
    benchmark: {
      include: ["bench/**/*.test.ts"],
    },
    environment: "jsdom",
    include: ["src/**/*.test.ts"],
    setupFiles: "src/test.ts",
  },
});
