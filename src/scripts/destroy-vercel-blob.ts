import { del, list } from "@vercel/blob";

let iteration = 0;
let chunk;

do {
  chunk = await list({ cursor: chunk?.cursor });

  await Promise.all(chunk.blobs.map((blob) => del(blob.url)));

  console.log("iteration:", iteration++);
} while (chunk.hasMore);
