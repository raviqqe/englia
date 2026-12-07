import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { FuseWordSuggestionService } from "@dictionary/application/infrastructure";
import { array, parse, string } from "valibot";

const dataDirectory = "data";

await mkdir(dataDirectory, { recursive: true });
await writeFile(
  join(dataDirectory, "index.json"),
  JSON.stringify(
    FuseWordSuggestionService.createIndex(
      parse(
        array(string()),
        JSON.parse(await readFile(join(dataDirectory, "words.json"), "utf-8")),
      ),
    ),
  ),
);
