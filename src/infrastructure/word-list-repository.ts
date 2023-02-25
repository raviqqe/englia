import { IWordList, IWordListInput } from "@/domain";

export interface IWordListRepository {
  list(): AsyncIterable<IWordList[]>;
  create(input: IWordListInput): Promise<string>;
  delete(id: string): Promise<void>;
  listWords(id: string): AsyncIterable<string[]>;
  createWord(id: string, word: string): Promise<void>;
  deleteWord(id: string, word: string): Promise<void>;
}
