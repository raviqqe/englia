import {
  vitePlugin as remix,
  cloudflareDevProxyVitePlugin as cloudflareDevProxy,
} from "@remix-run/dev";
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
    cloudflareDevProxy(),
    remix({
      appDirectory: "src/app",
      ignoredRouteFiles: [
        "**/*.{css,map,scss,snap,test.ts{,x}}",
        "**/{default,error,global-error,head,layout,loading,not-found,page,robots,sitemap}.ts{,x}",
      ],
    }),
    tsconfigPaths(),
  ],
  resolve: {
    preserveSymlinks: true,
  },
  ssr: {
    noExternal: ["react-use"],
  },
});
