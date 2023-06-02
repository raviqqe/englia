import { Cache } from "./cache.js";
import { type CachedRepository } from "./cached-repository.js";

export class MemoryCache<T> extends Cache<T> implements CachedRepository {
  private values: Record<string, T> = {};

  // eslint-disable-next-line @typescript-eslint/require-await
  public async get(key: string): Promise<T | null> {
    return this.values[key] ?? null;
  }

  // eslint-disable-next-line @typescript-eslint/require-await
  public async set(key: string, value: T): Promise<void> {
    this.values[key] = value;
  }

  // eslint-disable-next-line @typescript-eslint/require-await
  public async clear(): Promise<void> {
    this.values = {};
  }
}
