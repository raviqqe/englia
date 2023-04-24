import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { FrequentWordFetcher } from "@/infrastructure/frequent-word-fetcher.js";
import { GotTextHttpClient } from "@/infrastructure.js";

const dataDirectory = "data";

const words = await new FrequentWordFetcher(new GotTextHttpClient()).fetch();

await mkdir(dataDirectory, { recursive: true });
await writeFile(join(dataDirectory, "words.json"), JSON.stringify(words));
