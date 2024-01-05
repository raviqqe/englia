import { Cache } from "@/infrastructure/cache.js";

export class IterableCache<T> {
  constructor(private readonly cache: Cache<T[]>) {}

  public async *getOrSet(
    key: string,
    getValues: () => AsyncIterable<T>,
  ): AsyncIterable<T> {
    const cachedWords = await this.cache.get(key);

    if (cachedWords) {
      yield* cachedWords;
      return;
    }

    const values = [];

    for await (const value of getValues()) {
      values.push(value);
      yield value;
    }

    await this.cache.set(key, values);
  }
}
