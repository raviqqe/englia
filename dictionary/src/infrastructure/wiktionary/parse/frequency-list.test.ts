import { readFile } from "fs/promises";
import { expect, it } from "vitest";
import { parseFrequencyList } from "./frequency-list.js";

for (const count of [10000, 20000]) {
  it(`parses a ${count} frequency list`, async () => {
    expect(
      parseFrequencyList(
        await readFile(`test/wiktionary/frequency-list/${count}.html`, "utf-8"),
      ),
    ).toMatchSnapshot();
  });
}
