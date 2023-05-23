import { type TextHttpClient } from "./http";
import { parseWordsOfTheDay } from "./wiktionary/parse/word-of-the-day";
import { type WordsOfTheDayService } from "./words-of-the-day-service";

const url =
  "https://en.wiktionary.org/w/api.php?action=featuredfeed&feed=wotd&feedformat=atom";

export class WiktionaryWordsOfTheDayService implements WordsOfTheDayService {
  constructor(private readonly httpClient: TextHttpClient) {}

  public async fetch(): Promise<string[]> {
    return parseWordsOfTheDay(await this.httpClient.get(url));
  }
}
