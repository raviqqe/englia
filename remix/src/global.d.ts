import { type Cloudflare } from "./cloudflare-worker.d.ts";

declare module "react-router" {
  interface AppLoadContext {
    cloudflare: {
      env: Cloudflare.Env;
      ctx: ExecutionContext;
    };
  }
}
