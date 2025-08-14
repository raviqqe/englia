import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { ValidWordLister } from "@dictionary/application/infrastructure";
import { last } from "@raviqqe/loscore";
import { cloudflare } from "~/environment/edge.js";
import { jsonHttpClient } from "~/main/edge/json-http-client.js";
import { wordExistenceChecker } from "~/main/edge/word-existence-checker.js";

const dataDirectory = "data";
const lister = new ValidWordLister(
  jsonHttpClient,
  wordExistenceChecker,
  cloudflare.accountId,
  cloudflare.apiToken,
  cloudflare.kv.namespaceId,
  2,
);

await mkdir(dataDirectory, { recursive: true });

const words = [];
let cursor: string | null = null;

do {
  const result = await lister.list(cursor ?? undefined);

  words.push(...result.words);
  cursor = result.cursor;

  // biome-ignore lint/suspicious/noConsole: Critical output
  console.log({ count: words.length, cursor: last(words) });
} while (cursor);

await writeFile(
  join(dataDirectory, "words.json"),
  JSON.stringify(words.toSorted()),
);
