import { query } from "onerpc/client.js";
import { type DictionaryService } from "./dictionary-service";
import { type GET } from "@/app/api/definitions/route";
import { type WordDefinition } from "@/domain";

export class WebDictionaryService implements DictionaryService {
  public search(word: string): Promise<WordDefinition | null> {
    return query<typeof GET>("/api/definitions", word);
  }
}
