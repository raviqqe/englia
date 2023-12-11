import { map, range } from "@raviqqe/loscore";
import { CloudflareKvCache } from "@/infrastructure/cloudflare/cloudflare-kv-cache.js";
import { measureTime } from "@/infrastructure/benchmark.js";
import * as environment from "@/environment.js";

const cache = new CloudflareKvCache(
  environment.cloudflare.accountId,
  environment.cloudflare.apiToken,
  environment.cloudflare.kv.namespaceId,
  ["test"],
);

const data = [
  ...map(range(32, 127), (character) => String.fromCharCode(character)),
].join("");
const key = new URLSearchParams({
  bar: data,
  baz: data,
  foo: data,
}).toString();

// eslint-disable-next-line no-console
console.log({ key });

await measureTime("delete", () => cache.delete(key));
await measureTime("set", () => cache.set(key, { color: "red" }));
await measureTime("get", () => cache.get(key));
