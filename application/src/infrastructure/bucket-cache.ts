import { collectUint8Array } from "@raviqqe/loscore/async";
import type { Bucket } from "./bucket.js";
import { Cache } from "./cache.js";

export class BucketCache<T> extends Cache<T> {
  readonly #bucket: Bucket;

  constructor(bucket: Bucket) {
    super();

    this.#bucket = bucket;
  }

  async get(key: string): Promise<T | undefined> {
    const stream = await this.#bucket.get(key);

    return (
      stream &&
      (JSON.parse(
        new TextDecoder().decode(await collectUint8Array(stream)),
      ) as T)
    );
  }

  async set(key: string, value: T): Promise<void> {
    await this.#bucket.set(
      key,
      new TextEncoder().encode(JSON.stringify(value)),
    );
  }

  async delete(key: string): Promise<void> {
    await this.#bucket.delete(key);
  }
}
