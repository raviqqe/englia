import { type ICache } from "./cache";

export class MemoryCache<T> implements ICache<T> {
  private values: Record<string, T> = {};

  public async get(key: string): Promise<T | null> {
    return this.values[key] ?? null;
  }

  public async set(key: string, value: T): Promise<void> {
    this.values[key] = value;
  }
}
