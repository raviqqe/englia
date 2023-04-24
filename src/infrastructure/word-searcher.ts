import { type WordDefinition } from "@/domain.js";

export interface WordSearcher {
  search: (word: string) => Promise<WordDefinition | null>;
}
