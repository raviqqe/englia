import { type DictionaryService } from "./dictionary-service.js";
import { type ServerApiClient } from "./server-api-client.js";
import { type WordDefinition } from "@dictionary/domain";

export class ProxyDictionaryService implements DictionaryService {
  constructor(private readonly client: ServerApiClient) {}

  public search(word: string): Promise<WordDefinition | null> {
    return this.client.findWordDefinition(word);
  }
}
