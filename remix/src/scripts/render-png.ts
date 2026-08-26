import { readFile, writeFile } from "node:fs/promises";
import { parseArgs } from "node:util";
import { Resvg } from "@resvg/resvg-js";

const {
  values: { input, width, output },
} = parseArgs({
  options: {
    input: { type: "string" },
    output: { type: "string" },
    width: { type: "string" },
  },
});

if (!input || !width || !output) {
  throw new Error(
    "usage: render-png.ts --input <path> --width <pixels> --output <path>",
  );
}

await writeFile(
  output,
  new Resvg(await readFile(input), {
    fitTo: { mode: "width", value: Number(width) },
  })
    .render()
    .asPng(),
);
