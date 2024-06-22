import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { WiktionaryPageFetcher } from "@dictionary/application/infrastructure";
import { DefaultJsonHttpClient, FetchHttpClient } from "@dictionary/http";
import { minLength, parse, pipe, string, tuple } from "valibot";

const fixtureDirectory = "test/wiktionary/definition";
const [word] = parse(
  tuple([pipe(string(), minLength(1))]),
  process.argv.slice(2),
);

const page = await new WiktionaryPageFetcher(
  new DefaultJsonHttpClient(new FetchHttpClient()),
).fetch(word);

if (!page) {
  throw new Error("Page not found for: " + word);
}

await mkdir(fixtureDirectory, { recursive: true });
await writeFile(join(fixtureDirectory, word.replace(" ", "-") + ".html"), page);
