import { IEtymology } from "@/domain";

export interface IWordSearcher {
  search: (word: string) => Promise<IEtymology[]>;
}
