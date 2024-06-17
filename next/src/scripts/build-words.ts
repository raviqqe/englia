import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { ValidWordLister } from "@/infrastructure/valid-word-lister.js";
import { cloudflare } from "@/environment.js";

const dataDirectory = "data";

await mkdir(dataDirectory, { recursive: true });

const words = [];
let cursor;

do {
  const result = await new ValidWordLister(
    cloudflare.accountId,
    cloudflare.apiToken,
    cloudflare.kv.namespaceId,
  ).list();

  words.push(...result.words);
  cursor = result.cursor;
} while (cursor);

await writeFile(join(dataDirectory, "words.json"), JSON.stringify(words));
