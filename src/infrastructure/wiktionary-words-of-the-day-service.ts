import { got } from "got";
import { parseWordsOfTheDay } from "./wiktionary/parse/word-of-the-day.js";
import { type WordsOfTheDayService } from "./words-of-the-day-service.js";

const url =
  "https://en.wiktionary.org/w/api.php?action=featuredfeed&feed=wotd&feedformat=atom";

export class WiktionaryWordsOfTheDayService implements WordsOfTheDayService {
  public async fetch(): Promise<string[]> {
    return parseWordsOfTheDay((await got.get(url)).body);
  }
}
