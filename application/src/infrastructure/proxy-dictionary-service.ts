import type { WordDefinition } from "@dictionary/domain";
import type { DictionaryService } from "./dictionary-service.js";
import type { ServerApiClient } from "./server-api-client.js";

export class ProxyDictionaryService implements DictionaryService {
  private readonly client: ServerApiClient;

  public constructor(client: ServerApiClient) {
    this.client = client;
  }

  public search(word: string): Promise<WordDefinition | null> {
    return this.client.findWordDefinition(word);
  }
}
