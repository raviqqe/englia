import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { minLength, parse, string, tuple } from "valibot";
import { KyJsonHttpClient } from "@/infrastructure/http/ky-json-http-client.js";
import { WiktionaryPageFetcher } from "@/infrastructure/wiktionary-page-fetcher.js";

const fixtureDirectory = "test/wiktionary/definition";
const [word] = parse(tuple([string([minLength(1)])]), process.argv.slice(2));

const page = await new WiktionaryPageFetcher(new KyJsonHttpClient()).fetch(
  word,
);

if (!page) {
  throw new Error("Page not found for: " + word);
}

await mkdir(fixtureDirectory, { recursive: true });
await writeFile(join(fixtureDirectory, word.replace(" ", "-") + ".html"), page);
