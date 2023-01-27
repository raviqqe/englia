import { readFile } from "fs/promises";
import { resolve } from "path";
import { it, expect } from "vitest";
import { parse } from "./parse";

for (const page of ["apple", "fire", "read", "sound"]) {
  it(`parses a page of ${page}`, async () => {
    expect(
      parse(
        await readFile(
          resolve(__dirname, `../../../test/${page}.html`),
          "utf-8"
        )
      )
    ).toMatchSnapshot();
  });
}
