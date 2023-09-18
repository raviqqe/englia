import { list, put } from "@vercel/blob";

const prefix = `test/${encodeURIComponent(
  new URLSearchParams({ description: "red fruit", name: "apple" }).toString(),
)}`;
const path = `${prefix}/data`;

// eslint-disable-next-line no-console
console.log({ path, prefix });

const measureTime = async <T>(name: string, callback: () => Promise<T>) => {
  const time = Date.now();

  const value = await callback();

  // eslint-disable-next-line no-console
  console.log({ name, time: Date.now() - time, value });
};

await measureTime("put", async () => {
  await put(path, "Hello, world!", { access: "public" });
});

await measureTime("list", async () => await list({ limit: 1, prefix }));

const [blob] = (await list({ limit: 1, prefix })).blobs;

if (!blob) {
  throw new Error("Failed to fetch blob");
}

await measureTime("get", async () => await (await fetch(blob.url)).text());
