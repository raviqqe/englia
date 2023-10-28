import { writeFile, readFile } from "node:fs/promises";
import {
  minLength,
  object,
  union,
  parse,
  passthrough,
  record,
  string,
  tuple,
  unknown,
} from "valibot";

// TODO Remove this hack when the `enhanced-resolve` package is updated in Next.js.

const [, , module] = parse(
  tuple([unknown(), unknown(), string([minLength(1)])]),
  process.argv,
);
const path = `node_modules/${module}/package.json`;

const json = parse(
  passthrough(
    object({ exports: record(union([record(unknown()), string()])) }),
  ),
  JSON.parse(await readFile(path, "utf-8")),
);

for (const [key, value] of Object.entries(json.exports)) {
  if (key.endsWith(".js")) {
    json.exports[key.replace(/.js$/, ".ts")] = value;
  }
}

await writeFile(path, JSON.stringify(json, null, 2));
