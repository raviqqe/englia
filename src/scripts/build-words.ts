import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { validWordLister } from "@/main/server.js";

const dataDirectory = "data";

await mkdir(dataDirectory, { recursive: true });
await writeFile(
  join(dataDirectory, "words.json"),
  JSON.stringify(await validWordLister.list())
);
