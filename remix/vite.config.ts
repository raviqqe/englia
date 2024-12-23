import { reactRouter } from "@react-router/dev/vite";
import { cloudflareDevProxy } from "@react-router/dev/vite/cloudflare";
import { defineConfig, type Plugin } from "vite";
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
    cloudflareDevProxy() as Plugin,
    reactRouter() as Plugin[],
    tsconfigPaths() as Plugin,
  ],
  ssr: {
    noExternal: ["react-use"],
  },
});
