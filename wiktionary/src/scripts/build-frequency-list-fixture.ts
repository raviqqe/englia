import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { DefaultTextHttpClient, FetchHttpClient } from "@dictionary/http";

const url =
  "https://en.wiktionary.org/wiki/Wiktionary:Frequency_lists/English/Wikipedia_(2016)";
const directory = "test/wiktionary/frequency-list";

const textHttpClient = new DefaultTextHttpClient(new FetchHttpClient());

await mkdir(directory, { recursive: true });
await writeFile(join(directory, "10000.html"), await textHttpClient.fetch(url));
await writeFile(
  join(directory, "20000.html"),
  await textHttpClient.fetch(url + "/10001-20000"),
);
