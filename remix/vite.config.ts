import {
  vitePlugin as remix,
  cloudflareDevProxyVitePlugin as cloudflareDevProxy,
} from "@remix-run/dev";
import { defineConfig } from "vite";
import { patchCssModules } from "vite-css-modules";
import tsconfigPaths from "vite-tsconfig-paths";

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
    patchCssModules(),
  ],
  ssr: {
    noExternal: ["react-use"],
  },
});
