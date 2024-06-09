import { type WordDefinition } from "@dictionary/domain";

export interface DictionaryService {
  search: (word: string) => Promise<WordDefinition | null>;
}
