import { collectUint8Array } from "@raviqqe/loscore/async";
import { Cache } from "../cache.js";
import type { AwsS3Bucket } from "./aws-s3-bucket.js";

export class AwsS3Cache<T> extends Cache<T> {
  readonly #bucket: AwsS3Bucket;

  constructor(bucket: AwsS3Bucket) {
    super();

    this.#bucket = bucket;
  }

  async get(key: string): Promise<T | undefined> {
    const stream = await this.#bucket.get(key);

    return (
      stream &&
      (JSON.parse(
        new TextDecoder().decode(
          await collectUint8Array(stream as ReadableStream<Uint8Array>),
        ),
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
