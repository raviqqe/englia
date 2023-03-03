import { type IWordDefinition } from "@/domain/index";

export interface IWordSearcher {
  search: (word: string) => Promise<IWordDefinition | null>;
}
