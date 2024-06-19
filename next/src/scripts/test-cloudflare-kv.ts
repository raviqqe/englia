import * as environment from "@/environment.js";
import { measureTime } from "@dictionary/application/infrastructure";
import { CloudflareKvCache } from "@dictionary/application/infrastructure";

const key = "foo";

const cache = new CloudflareKvCache(
  environment.cloudflare.accountId,
  environment.cloudflare.apiToken,
  environment.cloudflare.kv.namespaceId,
  ["test"],
);

await measureTime("set", () => cache.set(key, { name: "john" }));
await measureTime("get", () => cache.get(key));
await measureTime("delete", () => cache.delete(key));
