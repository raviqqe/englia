import { WordsOfTheDayFetcher } from "./words-of-the-day-fetcher";

const url =
  "https://en.wiktionary.org/w/api.php?action=featuredfeed&feed=wotd&feedformat=atom";
const limit = 10;

export class WiktionaryWordsOfTheDayFetcher implements WordsOfTheDayFetcher {
  public async fetch(limit: number): Promise<string[]> {
    return parseWordsOfTheDay((await got.get(url)).body)
      .slice(0, limit)
      .reverse();
  }
}
