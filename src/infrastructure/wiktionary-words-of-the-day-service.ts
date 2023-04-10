import ky from "ky-universal";
import { parseWordsOfTheDay } from "./wiktionary/parse/word-of-the-day";
import { type WordsOfTheDayService } from "./words-of-the-day-service";

const url =
  "https://en.wiktionary.org/w/api.php?action=featuredfeed&feed=wotd&feedformat=atom";

export class WiktionaryWordsOfTheDayService implements WordsOfTheDayService {
  public async fetch(): Promise<string[]> {
    return parseWordsOfTheDay(await (await ky.get(url)).text());
  }
}
