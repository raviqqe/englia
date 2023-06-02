export interface ClearableCache {
  clear(key: string): Promise<void>;
}
