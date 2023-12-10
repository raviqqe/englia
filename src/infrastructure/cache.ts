export abstract class Cache<T> {
  public async getOrSet(key: string, getValue: () => Promise<T>): Promise<T> {
    const cached = await this.get(key);

    if (cached !== null) {
      return cached;
    }

    const value = await getValue();

    await this.set(key, value);

    return value;
  }

  // TODO Return `T | undefined`.
  public abstract get(key: string): Promise<T | null>;
  public abstract set(key: string, value: T): Promise<void>;
}
