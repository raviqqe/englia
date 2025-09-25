import mdx from "@mdx-js/rollup";
import { unstable_reactRouterRSC as reactRouter } from "@react-router/dev/vite";
import { cloudflareDevProxy } from "@react-router/dev/vite/cloudflare";
import rsc from "@vitejs/plugin-rsc";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  esbuild: {
    legalComments: "none",
  },
  optimizeDeps: {
    include: ["react-use"],
  },
  plugins: [tsconfigPaths(), mdx(), cloudflareDevProxy(), reactRouter(), rsc()],
  ssr: {
    noExternal: ["react-use"],
  },
});
