import { ISavedWord } from "@/domain/saved-word";

export interface ISearchHistoryRepository {
  list(): AsyncIterator<ISavedWord[], void>;
  create(word: string): Promise<void>;
  delete(): Promise<void>;
}
