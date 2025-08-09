import {
  type WordList,
  type WordListInput,
  type WordListUpdate,
} from "@dictionary/domain";

export interface WordListRepository {
  containsWord(id: string, word: string): Promise<boolean>;
  count(): Promise<number>;
  countWords(id: string): Promise<number>;
  create(input: WordListInput): Promise<string>;
  createWord(id: string, word: string): Promise<void>;
  delete(id: string): Promise<void>;
  deleteWord(id: string, word: string): Promise<void>;
  find(id: string): Promise<WordList | null>;
  list(): AsyncIterable<WordList[]>;
  listAllWords(id: string): Promise<string[]>;
  listWords(id: string): AsyncIterable<string[]>;
  update(id: string, update: Partial<WordListUpdate>): Promise<void>;
}
