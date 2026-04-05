// TODO Create a `@dictionary/cache` package.
export abstract class Cache<T> {
  async getOrSet(key: string, getValue: () => Promise<T>): Promise<T> {
    const cached = await this.get(key);

    if (cached !== undefined) {
      return cached;
    }

    const value = await getValue();

    await this.set(key, value);

    return value;
  }

  abstract get(key: string): Promise<T | undefined>;
  abstract set(key: string, value: T): Promise<void>;
}
