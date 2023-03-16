export abstract class Cache<T> {
  public abstract get(id: string): Promise<T | null>;
  public abstract set(id: string, data: T): Promise<void>;

  public async getOrSet(key: string, getValue: () => Promise<T>): Promise<T> {
    const cached = await this.get(key);

    if (cached !== null) {
      return cached;
    }

    const value = await getValue();

    this.set(key, value);

    return value;
  }
}
