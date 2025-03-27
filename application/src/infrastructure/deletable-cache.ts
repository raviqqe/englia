export interface DeletableCache {
  delete(...args: unknown[]): Promise<void>;
}
