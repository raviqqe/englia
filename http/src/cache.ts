// TODO Create a `@dictionary/cache` package.
export abstract class Cache<T> {
  public async getOrSet(key: string, getValue: () => Promise<T>): Promise<T> {
    const cached = await this.get(key);

    if (cached !== undefined) {
      return cached;
    }

    const value = await getValue();

    await this.set(key, value);

    return value;
  }

  public abstract get(key: string): Promise<T | undefined>;
  public abstract set(key: string, value: T): Promise<void>;
}
