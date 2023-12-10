import { Cache } from "./cache.js";

// TODO Remove this class.
export class JsonCache<
  T extends boolean | number | null | object | string | unknown[],
> extends Cache<T> {
  constructor(private readonly cache: Cache<{ value: T }>) {
    super();
  }

  public async get(key: string): Promise<T | null> {
    const object = await this.cache.get(key);

    return object?.value ?? null;
  }

  public async set(key: string, value: T): Promise<void> {
    await this.cache.set(key, { value });
  }
}
