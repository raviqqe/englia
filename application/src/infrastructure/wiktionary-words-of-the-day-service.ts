import type { TextHttpClient } from "@dictionary/http";
import { parseWordsOfTheDay } from "@dictionary/wiktionary";
import type { WordsOfTheDayService } from "./words-of-the-day-service.js";

const url =
  "https://en.wiktionary.org/w/api.php?action=featuredfeed&feed=wotd&feedformat=atom";

export class WiktionaryWordsOfTheDayService implements WordsOfTheDayService {
  private readonly httpClient: TextHttpClient;

  public constructor(httpClient: TextHttpClient) {
    this.httpClient = httpClient;
  }

  public async fetch(): Promise<string[]> {
    return parseWordsOfTheDay(await this.httpClient.fetch(url));
  }
}
