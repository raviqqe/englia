import { defineConfig, type Plugin } from "vitest/config";
import react from "@vitejs/plugin-react";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  plugins: [react() as Plugin[], tsconfigPaths() as Plugin],
  test: {
    environment: "jsdom",
    include: ["src/**/*.test.ts{,x}"],
    setupFiles: "src/test.ts",
    benchmark: {
      include: ["bench/**/*.test.ts{,x}"],
    },
  },
});
