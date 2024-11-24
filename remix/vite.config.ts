import { reactRouter } from "@react-router/dev/vite";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";
import mdx from "@mdx-js/rollup";

export default defineConfig({
  esbuild: {
    legalComments: "none",
  },
  optimizeDeps: {
    include: ["react-use"],
  },
  plugins: [
    mdx(),
    reactRouter({
      appDirectory: "src/app",
      ignoredRouteFiles: ["**/*.{css,map,scss,snap,test.ts{,x}}"],
    }),
    tsconfigPaths(),
  ],
  ssr: {
    noExternal: ["react-use"],
  },
});
