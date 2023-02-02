export interface ISearchHistoryRepository {
  list(): AsyncIterator<string[], void>;
  create(word: string): Promise<void>;
  dlelete(): Promise<void>;
}
