import { type WordDefinition } from "@/domain";

export interface WordSearcher {
  search: (word: string) => Promise<WordDefinition | null>;
}
