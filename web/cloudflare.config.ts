import { bindings, defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    compatibilityDate: "2026-06-26",
    compatibilityFlags: ["global_fetch_strictly_public", "nodejs_compat"],
    entrypoint: "src/worker.ts",
    env: {
      kv: bindings.kv({ id: "c98ed76268fd441cabd707fe0956f4d6" }),
      // biome-ignore lint/style/useNamingConvention: Worker secret
      OPENAI_API_KEY: bindings.secret(),
      // spell-checker: disable-next-line
      r2: bindings.r2({ name: "dictioanry-prodution" }),
    },
    name: "dictionary",
    observability: { enabled: true },
    placement: { mode: "smart" },
    workersDev: false,
  },
});
