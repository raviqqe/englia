import { expect, it } from "vitest";
import { WiktionaryWordsOfTheDayService } from "./wiktionary-words-of-the-day-service";

const service = new WiktionaryWordsOfTheDayService();

it(
  "fetches words of the day",
  async () => {
    expect((await service.fetch()).length).toBeGreaterThanOrEqual(10);
  },
  10 * 1000
);
