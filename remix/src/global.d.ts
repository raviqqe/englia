import { type KVNamespace, type R2Bucket } from "@cloudflare/workers-types";
import { type PlatformProxy } from "wrangler";

declare module "react-router" {
  // TODO Use the `Cloudflare.Env` type generated automatically.
  interface AppLoadContext {
    cloudflare: Omit<
      PlatformProxy<{
        kv: KVNamespace;
        r2: R2Bucket;
      }>,
      "dispose"
    >;
  }
}
