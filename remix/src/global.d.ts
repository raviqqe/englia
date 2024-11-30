import { type PlatformProxy } from "wrangler";

declare module "@remix-run/cloudflare" {
  interface AppLoadContext {
    cloudflare: Omit<PlatformProxy<Env>, "dispose">;
  }
}

declare module "@remix-run/server-runtime" {
  interface Future {
    // eslint-disable-next-line @typescript-eslint/naming-convention
    v3_singleFetch: true;
  }
}
