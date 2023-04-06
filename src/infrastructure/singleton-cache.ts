export abstract class SingletonCache<T> {
  public async getOrSet(getValue: () => Promise<T>): Promise<T> {
    const cached = await this.get();

    if (cached !== null) {
      return cached;
    }

    const value = await getValue();

    await this.set(value);

    return value;
  }

  public abstract get(): Promise<T | null>;
  public abstract set(value: T): Promise<void>;
}
