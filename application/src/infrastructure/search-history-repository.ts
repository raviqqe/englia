import { type SavedWord } from "@dictionary/domain";

export interface SearchHistoryRepository {
  list(): AsyncIterable<SavedWord[]>;
  create(word: string): Promise<void>;
  delete(): Promise<void>;
}
