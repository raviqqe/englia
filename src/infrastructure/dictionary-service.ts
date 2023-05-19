import { type WordDefinition } from "@/domain";

export interface DictionaryService {
  search: (word: string) => Promise<WordDefinition | null>;
}
