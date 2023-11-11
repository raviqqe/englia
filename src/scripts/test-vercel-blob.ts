import { map, range } from "@raviqqe/loscore";
import { VercelBlobCache } from "@/infrastructure/vercel/vercel-blob-cache.js";
import { VercelBlob } from "@/infrastructure/vercel/vercel-blob.js";

const measureTime = async <T>(name: string, callback: () => Promise<T>) => {
  const time = Date.now();

  const value = await callback();

  // eslint-disable-next-line no-console
  console.log({ name, time: Date.now() - time, value });
};

const cache = new VercelBlobCache(new VercelBlob("test"));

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
