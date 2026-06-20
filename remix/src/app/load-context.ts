import { createContext, type RouterContext } from "react-router";

type CloudflareLoadContext = { env: Cloudflare.Env };

// The Cloudflare Pages function and the route loaders are bundled into separate
// outputs, so the context key is reconciled through the worker's global scope to
// keep a single identity shared between writing and reading the load context.
const registry = globalThis as typeof globalThis & {
  cloudflareContext?: RouterContext<CloudflareLoadContext>;
};

export const cloudflareContext = (registry.cloudflareContext ??=
  createContext<CloudflareLoadContext>());
