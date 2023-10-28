import { writeFile, readFile } from "node:fs/promises";
import { z } from "valibot";

// This script enforces the use of a browser bundle in a package.

const [, , module] = z
  .tuple([z.unknown(), z.unknown(), z.string().min(1)])
  .parse(process.argv);
const path = `node_modules/${module}/package.json`;

const json = z
  .object({ exports: z.record(z.union([z.record(z.unknown()), z.string()])) })
  .passthrough()
  .parse(JSON.parse(await readFile(path, "utf-8")));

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
