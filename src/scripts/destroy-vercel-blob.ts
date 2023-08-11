import { del, list } from "@vercel/blob";

let chunk;

do {
  chunk = await list(chunk);

  await Promise.all(chunk.blobs.map((blob) => del(blob.url)));
} while (chunk.hasMore);
