import { type DictionaryService } from "./dictionary-service";
import { type ServerApiClient } from "./server-api-client";
import { type WordDefinition } from "@/domain";

export class WebDictionaryService implements DictionaryService {
  constructor(private readonly client: ServerApiClient) {}

  public search(word: string): Promise<WordDefinition | null> {
    return this.client.findWordDefinition(word);
  }
}
