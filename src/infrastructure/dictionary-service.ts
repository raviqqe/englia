import { type WordDefinition } from "@/domain.js";

export interface DictionaryService {
  search: (word: string) => Promise<WordDefinition | null>;
}
