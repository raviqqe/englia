import {
  cloudflareDevProxyVitePlugin as cloudflareDevProxy,
  vitePlugin as remix,
} from "@remix-run/dev";
import { installGlobals } from "@remix-run/node";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";

installGlobals();

export default defineConfig({
  optimizeDeps: {
    include: ["react-use"],
  },
  plugins: [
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
  ssr: {
    noExternal: ["react-use"],
  },
});
