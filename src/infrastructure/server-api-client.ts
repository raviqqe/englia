import { Client } from "onerpc/client";
import { type WikipediaPage } from "./wikipedia-page-fetcher.js";
import type * as definitionApi from "@/app/api/definitions/route.js";
import type * as simpleDefinitionApi from "@/app/api/definitions/simple/v2/route.js";
import type * as partOfSpeechApi from "@/app/api/parts-of-speech/route.js";
import type * as similarWordApi from "@/app/api/similar-words/route.js";
import type * as wikipediaPageApi from "@/app/api/wikipedia/pages/route.js";
import type * as wiktionaryPageApi from "@/app/api/wiktionary/pages/route.js";
import type * as wordsOfTheDayApi from "@/app/api/words-of-the-day/route.js";
import { type SimpleWordDefinition, type WordDefinition } from "@/domain.js";
import { baseUrl } from "@/environment.js";

export class ServerApiClient {
  private readonly client: Client = new Client({ baseUrl });

  public findWordDefinition(word: string): Promise<WordDefinition | null> {
    return this.client.query<typeof definitionApi.GET>(
      "/api/definitions",
      word,
    );
  }

  public async findSimpleWordDefinition(
    word: string,
  ): Promise<SimpleWordDefinition> {
    return this.client.query<typeof simpleDefinitionApi.GET>(
      "/api/definitions/simple/v2",
      word,
    );
  }

  public async listPartsOfSpeech(word: string): Promise<string[]> {
    return this.client.query<typeof partOfSpeechApi.GET>(
      "/api/parts-of-speech",
      word,
    );
  }

  public listSimilarWords(word: string): Promise<string[]> {
    return this.client.query<typeof similarWordApi.GET>(
      "/api/similar-words",
      word,
    );
  }

  public listWordsOfTheDay(): Promise<string[]> {
    return this.client.query<typeof wordsOfTheDayApi.GET>(
      "/api/words-of-the-day",
      undefined,
    );
  }

  public findWikipediaPage(word: string): Promise<WikipediaPage | null> {
    return this.client.query<typeof wikipediaPageApi.GET>(
      "/api/wikipedia/pages",
      word,
    );
  }

  public findWiktionaryPage(word: string): Promise<string | null> {
    return this.client.query<typeof wiktionaryPageApi.GET>(
      "/api/wiktionary/pages",
      word,
    );
  }
}
