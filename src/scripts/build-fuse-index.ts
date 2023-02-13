import { mkdir, writeFile } from "fs/promises";
import { join } from "path";
import { got } from "got";
import { normalizeText } from "@/domain";
import { FuseWordSuggester } from "@/infrastructure/fuse-word-suggester";

// TODO Use a bigger corpus.
const wordsUrl = "https://github.com/dolph/dictionary/raw/master/popular.txt";
const dataDirectory = "data/fuse";

(async () => {
  const response = await got.get(wordsUrl);
  const words = response.body.split("\n").map(normalizeText).filter(Boolean);

  await mkdir(dataDirectory, { recursive: true });
  await writeFile(join(dataDirectory, "words.json"), JSON.stringify(words));
  await writeFile(
    join(dataDirectory, "index.json"),
    JSON.stringify(FuseWordSuggester.createIndex(words))
  );
})().catch((error) => {
  // eslint-disable-next-line no-console
  console.error(error);
  process.exit(1);
});
