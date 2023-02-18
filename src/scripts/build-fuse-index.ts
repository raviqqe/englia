import { mkdir, writeFile } from "fs/promises";
import { join } from "path";
import { CommandRunner } from "@/infrastructure/command-runner";
import { FuseWordSuggester } from "@/infrastructure/fuse-word-suggester";
import { GotTextHttpClient } from "@/infrastructure/got-text-http-client";
import { PopularWordFetcher } from "@/infrastructure/popular-word-fetcher";

const dataDirectory = "data/fuse";

new CommandRunner().run(async () => {
  const words = await new PopularWordFetcher(new GotTextHttpClient()).fetch();

  await mkdir(dataDirectory, { recursive: true });
  await writeFile(join(dataDirectory, "words.json"), JSON.stringify(words));
  await writeFile(
    join(dataDirectory, "index.json"),
    JSON.stringify(FuseWordSuggester.createIndex(words))
  );
});
