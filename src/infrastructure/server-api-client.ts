import { Client } from "onerpc/client.js";
import { type WikipediaPage } from "./wikipedia-page-fetcher";
import type * as definitionApi from "@/app/api/definitions/route";
import type * as similarWordApi from "@/app/api/similar-words/route";
import type * as simpleDefinitionApi from "@/app/api/simple-definitions/route";
import type * as wikipediaPageApi from "@/app/api/wikipedia/pages/route";
import type * as wordsOfTheDayApi from "@/app/api/words-of-the-day/route";
import { type SimpleWordDefinition, type WordDefinition } from "@/domain";
import { baseUrl } from "@/environment";

export class ServerApiClient {
  private readonly client: Client = new Client({ baseUrl });

  public findWordDefinition(word: string): Promise<WordDefinition | null> {
    return this.client.query<typeof definitionApi.GET>(
      "/api/definitions",
      word
    );
  }

  public async findSimpleWordDefinition(
    word: string
  ): Promise<SimpleWordDefinition> {
    return this.client.query<typeof simpleDefinitionApi.GET>(
      "/api/simple-definitions",
      word
    );
  }

  public listSimilarWords(word: string): Promise<string[]> {
    return this.client.query<typeof similarWordApi.GET>(
      "/api/similar-words",
      word
    );
  }

  public listWordsOfTheDay(): Promise<string[]> {
    return this.client.query<typeof wordsOfTheDayApi.GET>(
      "/api/words-of-the-day",
      undefined
    );
  }

  public findWikipediaPage(word: string): Promise<WikipediaPage | null> {
    return this.client.query<typeof wikipediaPageApi.GET>(
      "/api/wikipedia/pages",
      word
    );
  }
}
