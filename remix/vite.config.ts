import { vitePlugin as remix } from "@remix-run/dev";
import { installGlobals } from "@remix-run/node";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";

installGlobals();

export default defineConfig({
  optimizeDeps: {
    include: ["react-use"],
  },
  plugins: [
    remix({
      appDirectory: "src/app",
      ignoredRouteFiles: [
        "**/*.{css,map,scss,snap,test.ts{,x}}",
        "**/{default,error,global-error,head,layout,loading,not-found,page,robots,sitemap}.ts{,x}",
        "**/{about,api}/**",
      ],
    }),
    tsconfigPaths(),
  ],
  ssr: {
    noExternal: ["react-use"],
  },
});
