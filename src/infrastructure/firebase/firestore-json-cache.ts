import { Cache } from "../cache.js";
import { type FirestoreCache } from "./firestore-cache.js";

export class FirestoreJsonCache<
  T extends boolean | number | null | object | string | unknown[],
> extends Cache<T> {
  constructor(private readonly cache: FirestoreCache<{ value: T }>) {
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
