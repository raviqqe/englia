import { type PlatformProxy } from "wrangler";

type Cloudflare = Omit<PlatformProxy<Env>, "dispose">;

declare module "@remix-run/cloudflare" {
  interface AppLoadContext {
    cloudflare: Cloudflare;
  }
}

declare module "@remix-run/server-runtime" {
  interface Future {
    // eslint-disable-next-line @typescript-eslint/naming-convention
    // TODO Enable single fetch.
    v3_singleFetch: false;
  }
}
