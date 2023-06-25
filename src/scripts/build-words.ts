import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { FrequentWordLister } from "@/infrastructure/frequent-word-lister.js";
import { KyTextHttpClient } from "@/infrastructure.js";

const dataDirectory = "data";

const words = await new FrequentWordLister(new KyTextHttpClient()).list();

await mkdir(dataDirectory, { recursive: true });
await writeFile(join(dataDirectory, "words.json"), JSON.stringify(words));
