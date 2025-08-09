import { type PlatformProxy } from "wrangler";
import { type Cloudflare } from "./cloudflare-worker.d.ts";

declare module "react-router" {
  interface AppLoadContext {
    cloudflare: PlatformProxy<Cloudflare.Env>;
  }
}
