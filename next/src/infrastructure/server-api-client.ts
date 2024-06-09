import { Client } from "onerpc/client";
import { type WikipediaPage } from "./wikipedia-page-fetcher.js";
import type * as definitionApi from "@/app/api/definitions/route.js";
import type * as wikipediaPageApi from "@/app/api/wikipedia/pages/route.js";
import { type WordDefinition } from "@dictionary/domain";
import { baseUrl } from "@/environment.js";

export class ServerApiClient {
  private readonly client: Client = new Client({ baseUrl });

  public findWordDefinition(word: string): Promise<WordDefinition | null> {
    return this.client.query<typeof definitionApi.GET>(
      "/api/definitions",
      word,
    );
  }

  public findWikipediaPage(word: string): Promise<WikipediaPage | null> {
    return this.client.query<typeof wikipediaPageApi.GET>(
      "/api/wikipedia/pages",
      word,
    );
  }
}
