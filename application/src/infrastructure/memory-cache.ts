import { Cache } from "./cache.js";
import type { DeletableCache } from "./deletable-cache.js";

export class MemoryCache<T> extends Cache<T> implements DeletableCache {
  private readonly values: Record<string, T> = {};

  public async get(key: string): Promise<T | undefined> {
    return this.values[key];
  }

  public async set(key: string, value: T): Promise<void> {
    this.values[key] = value;
  }

  public async delete(key: string): Promise<void> {
    delete this.values[key];
  }
}
