import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { ValidWordLister } from "@/infrastructure/valid-word-lister.js";
import { cloudflare } from "@/environment.js";

const dataDirectory = "data";

export const validWordLister = new ValidWordLister(
  cloudflare.accountId,
  cloudflare.apiToken,
  cloudflare.kv.namespaceId,
);

await mkdir(dataDirectory, { recursive: true });
await writeFile(
  join(dataDirectory, "words.json"),
  JSON.stringify(await validWordLister.list()),
);
