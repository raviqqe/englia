import mdx from "@mdx-js/rollup";
import { reactRouter } from "@react-router/dev/vite";
import { cloudflareDevProxy } from "@react-router/dev/vite/cloudflare";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [mdx(), cloudflareDevProxy(), reactRouter()],
  resolve: {
    tsconfigPaths: true,
  },
});
