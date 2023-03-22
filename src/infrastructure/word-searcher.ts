import { type IWordDefinition } from "@/domain";

export interface WordSearcher {
  search: (word: string) => Promise<IWordDefinition | null>;
}
