import { type IWordDefinition } from "@/domain/index.js";

export interface IWordSearcher {
  search: (word: string) => Promise<IWordDefinition | null>;
}
