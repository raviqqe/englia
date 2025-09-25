import mdx from "@mdx-js/rollup";
import {
  reactRouter,
  unstable_reactRouterRSC as rsc,
} from "@react-router/dev/vite";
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
  plugins: [mdx(), cloudflareDevProxy(), rsc(), reactRouter(), tsconfigPaths()],
  ssr: {
    noExternal: ["react-use"],
  },
});
