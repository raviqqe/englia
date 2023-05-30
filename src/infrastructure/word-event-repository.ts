export interface WordEventRepository {
  list(): AsyncIterable<string[]>;
  create(word: string): Promise<void>;
}
