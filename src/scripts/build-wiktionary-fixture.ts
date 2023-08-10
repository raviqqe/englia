import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { z } from "zod";
import { ServerWiktionaryPageFetcher } from "@/infrastructure/server-wiktionary-page-fetcher.js";
import { KyJsonHttpClient } from "@/infrastructure.js";

const fixtureDirectory = "test";
const [word] = z.tuple([z.string().min(1)]).parse(process.argv.slice(2));

const page = await new ServerWiktionaryPageFetcher(new KyJsonHttpClient()).fetch(
  word,
);

if (!page) {
  throw new Error("Page not found for: " + word);
}

await mkdir(fixtureDirectory, { recursive: true });
await writeFile(join(fixtureDirectory, word + ".html"), page);
