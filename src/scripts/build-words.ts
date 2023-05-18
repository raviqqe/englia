import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { GotTextHttpClient } from "@/infrastructure.js";
import { FrequentWordFetcher } from "@/infrastructure/frequent-word-fetcher.js";

const dataDirectory = "data";

const words = await new FrequentWordFetcher(new GotTextHttpClient()).fetch();

await mkdir(dataDirectory, { recursive: true });
await writeFile(join(dataDirectory, "words.json"), JSON.stringify(words));
