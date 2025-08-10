import { collectUint8Array, toIterable } from "@raviqqe/loscore/async";
import { Cache } from "../cache.js";
import type { AwsS3Bucket } from "./aws-s3-bucket.js";

export class AwsS3Cache<T> extends Cache<T> {
  private readonly bucket: AwsS3Bucket;

  public constructor(bucket: AwsS3Bucket) {
    super();

    this.bucket = bucket;
  }

  public async get(key: string): Promise<T | undefined> {
    const stream = await this.bucket.get(key);

    return (
      stream &&
      (JSON.parse(
        new TextDecoder().decode(
          await collectUint8Array(
            toIterable(stream as ReadableStream<Uint8Array>),
          ),
        ),
      ) as T)
    );
  }

  public async set(key: string, value: T): Promise<void> {
    await this.bucket.set(key, new TextEncoder().encode(JSON.stringify(value)));
  }

  public async delete(key: string): Promise<void> {
    await this.bucket.delete(key);
  }
}
