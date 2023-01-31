export interface ISearchHistoryRepository {
  get(date: Date): Promise<string[]>;
  set(word: string): Promise<void>;
}
