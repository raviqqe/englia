import { del, list } from "@vercel/blob";

let chunk;

do {
  chunk = await list(chunk);

  for (const blob of chunk.blobs) {
    await del(blob);
  }
  await Promise.all(chunk.blobs);
} while (chunk.hasMore);
