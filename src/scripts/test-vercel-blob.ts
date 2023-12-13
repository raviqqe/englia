import { map, range } from "@raviqqe/loscore";
import { measureTime } from "@/infrastructure/benchmark.js";
import { VercelBlobCache } from "@/infrastructure/vercel/vercel-blob-cache.js";
import { VercelBlob } from "@/infrastructure/vercel/vercel-blob.js";

const cache = new VercelBlobCache(new VercelBlob(["test"]));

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
