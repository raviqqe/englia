import { type WikipediaPage } from "@dictionary/application/infrastructure";
import type * as application from "@dictionary/application/infrastructure";
import { type WordDefinition } from "@dictionary/domain";
import { Client } from "onerpc/client";
import type * as definitionApi from "@/app/api/definitions/route.js";
import type * as wikipediaPageApi from "@/app/api/wikipedia/pages/route.js";
import { baseUrl } from "@/environment.js";

export class ServerApiClient implements application.ServerApiClient {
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
