import { del, list } from "@vercel/blob";

const limit = 100;

let iteration = 0;
let chunk;

do {
  chunk = await list({ limit, cursor: chunk?.cursor });

  await Promise.all(chunk.blobs.map((blob) => del(blob.url)));

  console.log("iteration:", iteration++);
} while (chunk.hasMore);
