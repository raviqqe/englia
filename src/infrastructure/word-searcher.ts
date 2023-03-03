import { type IWordDefinition } from "@/domain";

export interface IWordSearcher {
  search: (word: string) => Promise<IWordDefinition | null>;
}
