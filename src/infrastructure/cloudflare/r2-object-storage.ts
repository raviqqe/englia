import {
  DeleteObjectCommand,
  GetObjectCommand,
  PutObjectCommand,
  S3Client,
} from "@aws-sdk/client-s3";
import { type ByteStream } from "../byte-stream.js";
import { type ObjectStorage } from "../object-storage.js";

export class CloudflareR2ObjectStorage implements ObjectStorage {
  private readonly client: S3Client;

  constructor(
    private readonly bucket: string,
    private readonly namespace: string[],
  ) {
    this.client = new S3Client({});
  }

  public async get(id: string): Promise<ByteStream | null> {
    /* eslint-disable @typescript-eslint/naming-convention */
    const { Body } = await this.client.send(
      new GetObjectCommand({ Bucket: this.bucket, Key: id }),
    );
    /* eslint-enable @typescript-eslint/naming-convention */

    return Body instanceof ReadableStream ? Body : null;
  }

  public async set(value: ByteStream): Promise<string> {
    const id = this.generateId();

    /* eslint-disable @typescript-eslint/naming-convention */
    await this.client.send(
      new PutObjectCommand({ Body: value, Bucket: this.bucket, Key: id }),
    );
    /* eslint-enable @typescript-eslint/naming-convention */

    return id;
  }

  public async delete(id: string): Promise<void> {
    /* eslint-disable @typescript-eslint/naming-convention */
    await this.client.send(
      new DeleteObjectCommand({ Bucket: this.bucket, Key: id }),
    );
    /* eslint-enable @typescript-eslint/naming-convention */
  }

  private generateId(): string {
    return [...this.namespace, crypto.randomUUID()].join("/");
  }
}
