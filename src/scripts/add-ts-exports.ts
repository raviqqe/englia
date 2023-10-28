import { writeFile, readFile } from "node:fs/promises";
import { z } from "valibot";

// TODO Remove this hack when the `enhanced-resolve` package is updated in Next.js.

const [, , module] = z
  .tuple([z.unknown(), z.unknown(), z.string().min(1)])
  .parse(process.argv);
const path = `node_modules/${module}/package.json`;

const json = z
  .object({ exports: z.record(z.union([z.record(z.unknown()), z.string()])) })
  .passthrough()
  .parse(JSON.parse(await readFile(path, "utf-8")));

for (const [key, value] of Object.entries(json.exports)) {
  if (key.endsWith(".js")) {
    json.exports[key.replace(/.js$/, ".ts")] = value;
  }
}

await writeFile(path, JSON.stringify(json, null, 2));
