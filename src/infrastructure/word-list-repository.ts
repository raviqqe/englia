import {
  type IWordList,
  type IWordListInput,
  type IWordListUpdate,
} from "@/domain";

export interface IWordListRepository {
  find(id: string): Promise<IWordList | null>;
  list(): AsyncIterable<IWordList[]>;
  create(input: IWordListInput): Promise<string>;
  update(id: string, update: Partial<IWordListUpdate>): Promise<void>;
  delete(id: string): Promise<void>;
  count(): Promise<number>;
  listWords(id: string): AsyncIterable<string[]>;
  sampleWord(id: string): Promise<string>;
  countWords(id: string): Promise<number>;
  createWord(id: string, word: string): Promise<void>;
  deleteWord(id: string, word: string): Promise<void>;
}
