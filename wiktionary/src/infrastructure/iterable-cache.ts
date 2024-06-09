import { type Cache } from "@/infrastructure/cache.js";

export class IterableCache<T> {
  constructor(private readonly cache: Cache<T[]>) {}

  public async *getOrSet(
    key: string,
    getValues: () => AsyncIterable<T>,
    test: (values: T[]) => unknown = () => true,
  ): AsyncIterable<T> {
    const cached = await this.cache.get(key);

    if (cached) {
      yield* cached;
      return;
    }

    const values = [];

    for await (const value of getValues()) {
      values.push(value);
      yield value;
    }

    if (test(values)) {
      await this.cache.set(key, values);
    }
  }
}
