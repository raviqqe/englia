import { Client } from "onerpc/client";
import { type WikipediaPage } from "./wikipedia-page-fetcher.js";
import type * as wikipediaPageApi from "@/app/api/wikipedia/pages/route.js";
import type * as wordsOfTheDayApi from "@/app/api/words-of-the-day/route.js";
import { baseUrl } from "@/environment.js";

export class ServerApiClient {
  private readonly client: Client = new Client({ baseUrl });

  // TODO Remove this.
  public listWordsOfTheDay(): Promise<string[]> {
    return this.client.query<typeof wordsOfTheDayApi.GET>(
      "/api/words-of-the-day",
      undefined,
    );
  }

  // TODO Remove this.
  public findWikipediaPage(word: string): Promise<WikipediaPage | null> {
    return this.client.query<typeof wikipediaPageApi.GET>(
      "/api/wikipedia/pages",
      word,
    );
  }
}
