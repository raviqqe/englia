import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { FuseWordSuggester } from "@/infrastructure/fuse-word-suggester";

const dataDirectory = "data";

await mkdir(dataDirectory, { recursive: true });

await writeFile(
  join(dataDirectory, "index.json"),
  JSON.stringify(
    FuseWordSuggester.createIndex(
      JSON.parse(await readFile(join(dataDirectory, "words.json"), "utf-8"))
    )
  )
);
