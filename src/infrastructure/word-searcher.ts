import { IWordDefinition } from "@/domain.js";

export interface IWordSearcher {
  search: (word: string) => Promise<IWordDefinition | null>;
}
