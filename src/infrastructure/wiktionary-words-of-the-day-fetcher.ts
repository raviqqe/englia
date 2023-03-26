import got from "got";
import { parseWordsOfTheDay } from "./wiktionary/parse/word-of-the-day";
import { WordsOfTheDayFetcher } from "./words-of-the-day-fetcher";

const url =
  "https://en.wiktionary.org/w/api.php?action=featuredfeed&feed=wotd&feedformat=atom";

export class WiktionaryWordsOfTheDayFetcher implements WordsOfTheDayFetcher {
  public async fetch(): Promise<string[]> {
    return parseWordsOfTheDay((await got.get(url)).body);
  }
}
