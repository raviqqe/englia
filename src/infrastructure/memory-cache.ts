import { Cache } from "./cache";

export class MemoryCache<T> extends Cache<T> {
  private values: Record<string, T> = {};

  // eslint-disable-next-line @typescript-eslint/require-await
  public async get(key: string): Promise<T | null> {
    return this.values[key] ?? null;
  }

  // eslint-disable-next-line @typescript-eslint/require-await
  public async set(key: string, value: T): Promise<void> {
    this.values[key] = value;
  }

  public clear(): void {
    this.values = {};
  }
}
