import { IDefinition } from "@/domain";

export interface IWordSearcher {
  search: (word: string) => Promise<IDefinition>;
}
