import { readFile } from "node:fs/promises";
import { expect, it } from "vitest";
import { textHttpClient } from "@dictionary/http/test";
import { WiktionaryWordsOfTheDayService } from "./wiktionary-words-of-the-day-service.js";

const service = new WiktionaryWordsOfTheDayService(textHttpClient);

it("fetches words of the day", async () => {
  textHttpClient.fetch.mockResolvedValue(
    await readFile("test/wiktionary/words-of-the-day.xml", "utf-8"),
  );

  expect((await service.fetch()).length).toBeGreaterThanOrEqual(10);
});
