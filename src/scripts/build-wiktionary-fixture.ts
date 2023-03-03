import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { z } from "zod";
import { CommandRunner } from "@/infrastructure/command-runner.js";
import { GotJsonHttpClient } from "@/infrastructure/index.js";
import { WiktionaryPageFetcher } from "@/infrastructure/wiktionary-page-fetcher.js";

const fixtureDirectory = "test";
const argumentListType = z.tuple([z.string().min(1)]);

new CommandRunner().run(async () => {
  const [word] = argumentListType.parse(process.argv.slice(2));

  const page = await new WiktionaryPageFetcher(new GotJsonHttpClient()).fetch(
    word
  );

  if (!page) {
    throw new Error("Page not found for: " + word);
  }

  await mkdir(fixtureDirectory, { recursive: true });
  await writeFile(join(fixtureDirectory, word + ".html"), page);
});
