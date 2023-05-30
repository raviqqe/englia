export interface WordEventRepository {
  create(word: string): Promise<void>;
  list(limit: number): Promise<string[]>;
}
