import { readFile } from "node:fs/promises";
import { minLength, parse, pipe, string, tuple } from "valibot";
import { parseDefinition } from "../index.js";

const [, , path] = parse(
  tuple([string(), string(), pipe(string(), minLength(1))]),
  process.argv,
);

const html = await readFile(path, "utf-8");

// biome-ignore lint/suspicious/noConsole: Critical output
console.log(JSON.stringify(parseDefinition(html), null, 2));
