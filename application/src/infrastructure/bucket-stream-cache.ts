import { collectUint8Array } from "@raviqqe/loscore/async";
import type { Bucket } from "./bucket.js";
import type { ByteStream } from "./byte-stream.js";
import { StreamCache } from "./stream-cache.js";

export class BucketStreamCache extends StreamCache {
  readonly #bucket: Bucket;

  constructor(bucket: Bucket) {
    super();

    this.#bucket = bucket;
  }

  async get(key: string): Promise<ByteStream | undefined> {
    return this.#bucket.get(key);
  }

  async set(key: string, value: ByteStream): Promise<void> {
    await this.#bucket.set(key, await collectUint8Array(value));
  }

  async delete(key: string): Promise<void> {
    await this.#bucket.delete(key);
  }
}
