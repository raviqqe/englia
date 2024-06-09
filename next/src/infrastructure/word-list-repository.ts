import {
  type WordList,
  type WordListInput,
  type WordListUpdate,
} from "@dictionary/domain";

export interface WordListRepository {
  find(id: string): Promise<WordList | null>;
  list(): AsyncIterable<WordList[]>;
  create(input: WordListInput): Promise<string>;
  update(id: string, update: Partial<WordListUpdate>): Promise<void>;
  delete(id: string): Promise<void>;
  count(): Promise<number>;
  listWords(id: string): AsyncIterable<string[]>;
  listAllWords(id: string): Promise<string[]>;
  countWords(id: string): Promise<number>;
  createWord(id: string, word: string): Promise<void>;
  deleteWord(id: string, word: string): Promise<void>;
  containsWord(id: string, word: string): Promise<boolean>;
}
