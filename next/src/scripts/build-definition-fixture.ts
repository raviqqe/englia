import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { minLength, parse, pipe, string, tuple } from "valibot";
import { WiktionaryPageFetcher } from "@/infrastructure/wiktionary-page-fetcher.js";
import { jsonHttpClient } from "@/main/edge/json-http-client.js";

const fixtureDirectory = "test/wiktionary/definition";
const [word] = parse(
  tuple([pipe(string(), minLength(1))]),
  process.argv.slice(2),
);

const page = await new WiktionaryPageFetcher(jsonHttpClient).fetch(word);

if (!page) {
  throw new Error("Page not found for: " + word);
}

await mkdir(fixtureDirectory, { recursive: true });
await writeFile(join(fixtureDirectory, word.replace(" ", "-") + ".html"), page);
