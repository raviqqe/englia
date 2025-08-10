import { collectUint8Array, toIterable } from "@raviqqe/loscore/async";
import type { ByteStream } from "../byte-stream.js";
import { StreamCache } from "../stream-cache.js";
import type { AwsS3Bucket } from "./aws-s3-bucket.js";

export class AwsS3StreamCache extends StreamCache {
  private readonly bucket: AwsS3Bucket;

  public constructor(bucket: AwsS3Bucket) {
    super();

    this.bucket = bucket;
  }

  public async get(key: string): Promise<ByteStream | undefined> {
    return this.bucket.get(key);
  }

  public async set(key: string, value: ByteStream): Promise<void> {
    await this.bucket.set(key, await collectUint8Array(toIterable(value)));
  }

  public async delete(key: string): Promise<void> {
    await this.bucket.delete(key);
  }
}
