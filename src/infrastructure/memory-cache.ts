import { Cache } from "./cache.js";
import { type DataClearer } from "./data-clearer.js";

export class MemoryCache<T> extends Cache<T> implements DataClearer {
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
