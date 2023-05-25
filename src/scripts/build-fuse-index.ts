import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { z } from "zod";
import { FuseWordSuggester } from "@/infrastructure/fuse-word-suggester.js";

const dataDirectory = "data";

await mkdir(dataDirectory, { recursive: true });
await writeFile(
  join(dataDirectory, "index.json"),
  JSON.stringify(
    FuseWordSuggester.createIndex(
      z
        .array(z.string())
        .parse(
          JSON.parse(await readFile(join(dataDirectory, "words.json"), "utf-8"))
        )
    )
  )
);
