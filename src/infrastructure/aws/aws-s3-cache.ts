import { toUint8Array } from "@raviqqe/loscore/async";
import { Cache } from "../cache.js";
import { type AwsS3Bucket } from "./aws-s3-bucket.js";

export class AwsS3Cache<T> extends Cache<T> {
  constructor(private readonly bucket: AwsS3Bucket) {
    super();
  }

  public async get(key: string): Promise<T | null> {
    const stream = await this.bucket.get(key);

    return stream
      ? (JSON.parse(
          new TextDecoder().decode(
            await toUint8Array(stream as ReadableStream<Uint8Array>),
          ),
        ) as T)
      : null;
  }

  public async set(key: string, value: T): Promise<void> {
    await this.bucket.set(key, new TextEncoder().encode(JSON.stringify(value)));
  }

  public async delete(key: string): Promise<void> {
    await this.bucket.delete(key);
  }
}
