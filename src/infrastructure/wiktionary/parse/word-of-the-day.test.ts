import { readFile } from "fs/promises";
import { resolve } from "path";
import { expect, it } from "vitest";
import { parseWordsOfTheDay } from "./word-of-the-day.js";

it("parses words of the day", async () => {
  expect(
    parseWordsOfTheDay(
      await readFile(
        resolve(__dirname, "../../../../test/words-of-the-day.xml.js"),
        "utf-8"
      )
    )
  ).toMatchSnapshot();
});
