import { readFile, writeFile } from "node:fs/promises";
import { parseArgs } from "node:util";
import { Resvg } from "@resvg/resvg-js";

const {
  positionals: [source, width, destination],
} = parseArgs({ allowPositionals: true });

if (!source || !width || !destination || !/^[1-9]\d*$/.test(width)) {
  throw new Error(
    "usage: render-png.ts <source> <width in pixels> <destination>",
  );
}

await writeFile(
  destination,
  new Resvg(await readFile(source), {
    fitTo: { mode: "width", value: Number(width) },
  })
    .render()
    .asPng(),
);
