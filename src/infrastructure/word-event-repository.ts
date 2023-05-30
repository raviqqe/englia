export interface WordEventRepository {
  list(limit: number): Promise<string[]>;
  create(word: string): Promise<void>;
}
