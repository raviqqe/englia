import { sleep } from "@raviqqe/hidash/promise.js";
import { type ListBlobResult, del, list } from "@vercel/blob";

const limit = 100;

let iteration = 0;
let chunk: ListBlobResult | undefined;

do {
  chunk = await list({ cursor: chunk?.cursor, limit });

  await Promise.all(chunk.blobs.map((blob) => del(blob.url)));
  await sleep(60 * 1000);

  // eslint-disable-next-line no-console
  console.log("iteration:", iteration++);
} while (chunk.hasMore);
