import { Client } from "onerpc/client";
import type * as definitionApi from "@/app/api/definitions/route.js";
import { type WordDefinition } from "@/domain.js";
import { baseUrl } from "@/environment.js";

export class ServerApiClient {
  private readonly client: Client = new Client({ baseUrl });

  public findWordDefinition(word: string): Promise<WordDefinition | null> {
    return this.client.query<typeof definitionApi.GET>(
      "/api/definitions",
      word,
    );
  }
}
