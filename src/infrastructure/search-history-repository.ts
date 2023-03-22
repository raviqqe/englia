import { type SavedWord } from "@/domain/saved-word";

export interface SearchHistoryRepository {
  list(): AsyncIterable<SavedWord[]>;
  create(word: string): Promise<void>;
  delete(): Promise<void>;
}
