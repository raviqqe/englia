import { defineConfig } from "vitest/config";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  plugins: [tsconfigPaths()],
  test: {
    include: ["src/**/*.test.ts{,x}"],
    setupFiles: "src/test.ts",
    benchmark: {
      include: ["bench/**/*.test.ts{,x}"],
    },
  },
});
