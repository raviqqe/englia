import { IWordList, IWordListInput, IWordListUpdate } from "@/domain";

export interface IWordListRepository {
  list(): AsyncIterable<IWordList[]>;
  create(input: IWordListInput): Promise<string>;
  update(id: string, update: Partial<IWordListUpdate>): Promise<void>;
  delete(id: string): Promise<void>;
  listWords(id: string): AsyncIterable<string[]>;
  createWord(id: string, word: string): Promise<void>;
  deleteWord(id: string, word: string): Promise<void>;
}
