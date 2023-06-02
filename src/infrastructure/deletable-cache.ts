export interface DeletableCache {
  delete(key: string): Promise<void>;
}
