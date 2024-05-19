import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { minLength, parse, string, tuple } from "valibot";
import { WiktionaryPageFetcher } from "@/infrastructure/wiktionary-page-fetcher.js";
import { DefaultJsonHttpClient } from "@/infrastructure/http/default-json-http-client.js";
import { FetchHttpClient } from "@/infrastructure/http/fetch-http-client.js";

const fixtureDirectory = "test/wiktionary/definition";
const [word] = parse(tuple([string([minLength(1)])]), process.argv.slice(2));

const page = await new WiktionaryPageFetcher(
  new DefaultJsonHttpClient(new FetchHttpClient()),
).fetch(word);

if (!page) {
  throw new Error("Page not found for: " + word);
}

await mkdir(fixtureDirectory, { recursive: true });
await writeFile(join(fixtureDirectory, word.replace(" ", "-") + ".html"), page);
