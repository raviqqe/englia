import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { ValidWordLister } from "@/infrastructure/valid-word-lister.js";
import { cloudflare } from "@/environment.js";

const dataDirectory = "data";
const lister = new ValidWordLister(
  cloudflare.accountId,
  cloudflare.apiToken,
  cloudflare.kv.namespaceId,
);

await mkdir(dataDirectory, { recursive: true });

const words = [];
let cursor;

do {
  const result = await lister.list();

  words.push(...result.words);
  cursor = result.cursor;

  console.log({ count: words.length });
} while (cursor);

await writeFile(
  join(dataDirectory, "words.json"),
  JSON.stringify(words.toSorted()),
);
