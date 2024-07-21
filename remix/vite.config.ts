import { vitePlugin as remix } from "@remix-run/dev";
import { defineConfig } from "vite";
import { patchCssModules } from "vite-css-modules";
import wasm from "vite-plugin-wasm";
import tsconfigPaths from "vite-tsconfig-paths";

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
      ],
    }),
    tsconfigPaths(),
    patchCssModules(),
    wasm(),
  ],
  ssr: {
    noExternal: ["react-use"],
  },
});
