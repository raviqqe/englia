import { normalizeText } from "@/domain";
import { FuseWordSuggestionService } from "@/infrastructure/fuse-word-suggestion-service";
import { mkdir, stat, writeFile } from "fs/promises";
import ky from "ky";
import { join } from "path";

// TODO Use a bigger corpus.
const wordsUrl = "https://github.com/dolph/dictionary/raw/master/popular.txt";
const dataDirectory = "data/fuse";

(async () => {
  const response = await ky.get(wordsUrl);
  const words = (await response.text())
    .split("\n")
    .map(normalizeText)
    .filter(Boolean);

  if (!(await stat(dataDirectory))) {
    await mkdir(dataDirectory);
  }

  await writeFile(join(dataDirectory, "words.json"), JSON.stringify(words));
  await writeFile(
    join(dataDirectory, "index.json"),
    JSON.stringify(FuseWordSuggestionService.createIndex(words))
  );
})();
