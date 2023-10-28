import { readFile } from "node:fs/promises";
import { minLength, parse, string, tuple } from "valibot";
import { parseDefinition } from "@/infrastructure/wiktionary.js";

const [, , path] = parse(
  tuple([string(), string(), string([minLength(1)])]),
  process.argv,
);

const html = await readFile(path, "utf-8");

// eslint-disable-next-line no-console
console.log(JSON.stringify(parseDefinition(html), null, 2));
