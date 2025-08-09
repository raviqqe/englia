import { type SavedWord } from "@dictionary/domain";

export interface SearchHistoryRepository {
  create(word: string): Promise<void>;
  delete(): Promise<void>;
  list(): AsyncIterable<SavedWord[]>;
}
