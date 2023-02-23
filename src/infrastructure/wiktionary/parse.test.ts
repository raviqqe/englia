import { readFile } from "fs/promises";
import { resolve } from "path";
import { it, expect } from "vitest";
import { parse } from "./parse-v2";

for (const page of [
  "apple",
  "email",
  "fire",
  "go",
  "hiking",
  "read",
  "possess",
  "rectangular",
  "savannah",
  "sound",
]) {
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
