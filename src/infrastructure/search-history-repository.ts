export interface ISearchHistoryRepository {
  list(date: Date): Promise<string[]>;
  create(word: string): Promise<void>;
}
