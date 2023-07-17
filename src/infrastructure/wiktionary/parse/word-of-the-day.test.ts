import { readFile } from "node:fs/promises";
import { expect, it } from "vitest";
import { parseWordsOfTheDay } from "./word-of-the-day.js";

it("parses words of the day", async () => {
  expect(
    parseWordsOfTheDay(
      await readFile("test/wiktionary/words-of-the-day.xml", "utf-8"),
    ),
  ).toMatchSnapshot();
});
