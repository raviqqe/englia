import { query } from "onerpc/client.js";
import { DictionaryService } from "./dictionary-service";
import type { GET } from "@/app/api/definitions/route";
import { WordDefinition } from "@/domain";

export class InternalDictionaryService implements DictionaryService {
  public search(word: string): Promise<WordDefinition | null> {
    return query<typeof GET>("/api/definitions", word);
  }
}
