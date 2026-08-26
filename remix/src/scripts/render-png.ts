import { readFile, writeFile } from "node:fs/promises";
import { Resvg } from "@resvg/resvg-js";
import {
  integer,
  minValue,
  number,
  parse,
  pipe,
  strictTuple,
  string,
  transform,
} from "valibot";

const [source, width, destination] = parse(
  strictTuple([
    string(),
    pipe(string(), transform(Number), number(), integer(), minValue(1)),
    string(),
  ]),
  process.argv.slice(2),
);

await writeFile(
  destination,
  new Resvg(await readFile(source), { fitTo: { mode: "width", value: width } })
    .render()
    .asPng(),
);
