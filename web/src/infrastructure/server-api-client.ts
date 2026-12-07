import type * as application from "@dictionary/application/infrastructure";
import type { WordDefinition } from "@dictionary/domain";
import { Client } from "onerpc/client";
import type * as definitionApi from "~/app/routes/api.definitions/route.js";
import type * as similarWordApi from "~/app/routes/api.similar-words/route.js";
import type * as wikipediaPageApi from "~/app/routes/api.wikipedia.pages/route.js";

export class ServerApiClient implements application.ServerApiClient {
  readonly #client: Client;

  constructor(accessToken: string, baseUrl: string) {
    this.#client = new Client({
      baseUrl,
      headers: { authorization: `Bearer ${accessToken}` },
    });
  }

  findWordDefinition(word: string): Promise<WordDefinition | null> {
    return this.#client.query<definitionApi.Get>("/api/definitions", word);
  }

  listSimilarWords(word: string): Promise<string[]> {
    return this.#client.query<similarWordApi.Get>("/api/similar-words", word);
  }

  findWikipediaPage(word: string): Promise<application.WikipediaPage | null> {
    return this.#client.query<wikipediaPageApi.Get>(
      "/api/wikipedia/pages",
      word,
    );
  }
}
