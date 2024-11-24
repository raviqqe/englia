import { reactRouter } from "@react-router/dev/vite";
import { cloudflareDevProxyVitePlugin as cloudflareDevProxy } from "@react-router/dev";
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
    reactRouter({
      appDirectory: "src/app",
      future: {
        v3_fetcherPersist: true,
        v3_relativeSplatPath: true,
        v3_throwAbortReason: true,
        v3_singleFetch: true,
        v3_lazyRouteDiscovery: true,
        unstable_routeConfig: true,
      },
      ignoredRouteFiles: ["**/*.{css,map,scss,snap,test.ts{,x}}"],
    }),
    tsconfigPaths(),
  ],
  ssr: {
    noExternal: ["react-use"],
  },
});
