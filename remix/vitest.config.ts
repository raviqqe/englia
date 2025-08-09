import react from "@vitejs/plugin-react";
import tsconfigPaths from "vite-tsconfig-paths";
import { defineConfig, type Plugin } from "vitest/config";

export default defineConfig({
  plugins: [react() as Plugin[], tsconfigPaths() as Plugin],
  test: {
    benchmark: {
      include: ["bench/**/*.test.ts{,x}"],
    },
    environment: "jsdom",
    include: ["src/**/*.test.ts{,x}"],
    setupFiles: "src/test.ts",
  },
});
