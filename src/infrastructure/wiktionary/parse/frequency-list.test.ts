import { readFile } from "fs/promises";
import { resolve } from "path";
import { expect, it } from "vitest";
import { parseWordsOfTheDay } from "./word-of-the-day";

for (const count of [10000, 20000]) {
  it(`parses a ${count} frequency list`, async () => {
    expect(
      parseWordsOfTheDay(
        await readFile(
          resolve(__dirname, `../../../../test/frequency-list/${count}.html`),
          "utf-8"
        )
      )
    ).toMatchSnapshot();
  });
}
