import {
  type IWordList,
  type IWordListInput,
  type IWordListUpdate,
} from "@/domain/index.js";

export interface IWordListRepository {
  find(id: string): Promise<IWordList | null>;
  list(): AsyncIterable<IWordList[]>;
  create(input: IWordListInput): Promise<string>;
  update(id: string, update: Partial<IWordListUpdate>): Promise<void>;
  delete(id: string): Promise<void>;
  listWords(id: string): AsyncIterable<string[]>;
  createWord(id: string, word: string): Promise<void>;
  deleteWord(id: string, word: string): Promise<void>;
}
