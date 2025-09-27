import mdx from "@mdx-js/rollup";
import { unstable_reactRouterRSC as reactRouter } from "@react-router/dev/vite";
import { cloudflareDevProxy } from "@react-router/dev/vite/cloudflare";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";
import rsc from "@vitejs/plugin-rsc";

export default defineConfig({
  esbuild: {
    legalComments: "none",
  },
  plugins: [tsconfigPaths(), mdx(), cloudflareDevProxy(), reactRouter(), rsc()],
});
