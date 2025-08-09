import mdx from "@mdx-js/rollup";
import { reactRouter } from "@react-router/dev/vite";
import { cloudflareDevProxy } from "@react-router/dev/vite/cloudflare";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  esbuild: {
    legalComments: "none",
  },
  optimizeDeps: {
    include: ["react-use"],
  },
  plugins: [mdx(), cloudflareDevProxy(), reactRouter(), tsconfigPaths()],
  ssr: {
    noExternal: ["react-use"],
  },
});
