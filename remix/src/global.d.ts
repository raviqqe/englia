import { type Cloudflare } from "./cloudflare-worker.d.ts";

declare module "react-router" {
  interface AppLoadContext {
    cloudflare: {
      ctx: ExecutionContext;
      env: Cloudflare.Env;
    };
  }
}
