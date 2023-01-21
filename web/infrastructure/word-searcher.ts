import { IWord } from "@/domain";

export interface IWordSearcher {
  search: (word: string) => Promise<IWord>;
}
