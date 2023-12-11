import { map, range } from "@raviqqe/loscore";
import { CloudflareKvCache } from "@/infrastructure/cloudflare/cloudflare-kv-cache.js";
import { measureTime } from "@/infrastructure/benchmark.js";

const cache = new CloudflareKvCache(
  process.env.CLOUDFLARE_ACCOUNT_ID ?? "",
  process.env.CLOUDFLARE_KV_NAMESPACE_ID ?? "",
  process.env.CLOUDFLARE_API_TOKEN ?? "",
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
