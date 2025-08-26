import mdx from "@mdx-js/rollup";
import rsc from "@vitejs/plugin-rsc/plugin";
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
  plugins: [
    mdx(),
    cloudflareDevProxy(),
    rsc({
      entries: {
        client: "src/entry.browser.tsx",
        rsc: "src/entry.rsc.ts",
        ssr: "src/entry.ssr.ts",
      },
    }),
    tsconfigPaths(),
  ],
  ssr: {
    noExternal: ["react-use"],
  },
});
