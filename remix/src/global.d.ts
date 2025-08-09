import { type PlatformProxy } from "wrangler";
import { type Cloudflare } from "./cloudflare.d.ts";

declare module "react-router" {
  interface AppLoadContext {
    cloudflare: Omit<PlatformProxy<Cloudflare.Env>, "dispose">;
  }
}
