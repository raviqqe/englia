import { Client } from "onerpc/client.js";
import type * as definitionApi from "@/app/api/definitions/route";
import { type WordDefinition } from "@/domain";
import { baseUrl } from "@/environment";

export class ServerApiClient {
  private readonly client: Client = new Client({ baseUrl });

  public findWordDefinition(word: string): Promise<WordDefinition | null> {
    return this.client.query<typeof definitionApi.GET>(
      "/api/definitions",
      word
    );
  }
}
