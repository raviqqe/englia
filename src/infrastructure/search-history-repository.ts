import { type ISavedWord } from "@/domain/saved-word.js";

export interface ISearchHistoryRepository {
  list(): AsyncIterable<ISavedWord[]>;
  create(word: string): Promise<void>;
  delete(): Promise<void>;
}
