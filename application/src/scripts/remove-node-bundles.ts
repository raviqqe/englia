import { writeFile, readFile } from "node:fs/promises";
import {
  tuple,
  unknown,
  string,
  minLength,
  parse,
  union,
  record,
  pipe,
  looseObject,
} from "valibot";

// This script enforces the use of a browser bundle in a package.

const [, , module] = parse(
  tuple([unknown(), unknown(), pipe(string(), minLength(1))]),
  process.argv,
);
const path = `node_modules/${module}/package.json`;

const json = parse(
  looseObject({
    exports: record(string(), union([record(string(), unknown()), string()])),
  }),
  JSON.parse(await readFile(path, "utf-8")),
);

for (const value of Object.values(json.exports)) {
  if (typeof value !== "object") {
    continue;
  }

  for (const key of Object.keys(value)) {
    if (key === "node") {
      delete value[key];
    }
  }
}

await writeFile(path, JSON.stringify({ type: "module", ...json }, null, 2));
