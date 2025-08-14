import {
  CloudflareKvCache,
  measureTime,
} from "@dictionary/application/infrastructure";
import * as environment from "~/environment/edge.js";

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
