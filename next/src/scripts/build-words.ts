import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { ValidWordLister } from "@/infrastructure/valid-word-lister.js";

export const validWordLister = new ValidWordLister(
  process.env.CLOUDFLARE_ACCOUNT_ID,
  process.env.CLOUDFLARE_KV_NAMESPACE_ID,
  process.env.CLOUDFLARE_API_TOKEN,
);

await mkdir(dataDirectory, { recursive: true });
await writeFile(
  join(dataDirectory, "words.json"),
  JSON.stringify(await validWordLister.list()),
);
