import {
  DeleteObjectCommand,
  GetObjectCommand,
  NoSuchKey,
  PutObjectCommand,
  S3Client,
} from "@aws-sdk/client-s3";
import { toString, toStringStream } from "@raviqqe/loscore/async";
import { Cache } from "../cache.js";

export class AwsS3Cache<T> extends Cache<T> {
  private readonly client: S3Client;

  constructor(
    endpoint: string,
    private readonly bucket: string,
    private readonly namespace: string[],
    accessKeyId: string,
    secretAccessKey: string,
  ) {
    super();

    this.client = new S3Client({
      credentials: {
        accessKeyId,
        secretAccessKey,
      },
      endpoint,
      region: "auto",
    });
  }

  public async get(key: string): Promise<T | null> {
    try {
      /* eslint-disable @typescript-eslint/naming-convention */
      const stream = (
        await this.client.send(
          new GetObjectCommand({ Bucket: this.bucket, Key: this.getKey(key) }),
        )
      ).Body?.transformToWebStream();
      /* eslint-enable @typescript-eslint/naming-convention */

      return stream
        ? (JSON.parse(
            await toString(
              toStringStream(stream as ReadableStream<Uint8Array>),
            ),
          ) as T)
        : null;
    } catch (error) {
      if (error instanceof NoSuchKey) {
        return null;
      }

      throw error;
    }
  }

  public async set(key: string, value: T): Promise<void> {
    /* eslint-disable @typescript-eslint/naming-convention */
    await this.client.send(
      new PutObjectCommand({
        Body: JSON.stringify(value),
        Bucket: this.bucket,
        Key: this.getKey(key),
      }),
    );
    /* eslint-enable @typescript-eslint/naming-convention */
  }

  public async delete(key: string): Promise<void> {
    /* eslint-disable @typescript-eslint/naming-convention */
    await this.client.send(
      new DeleteObjectCommand({ Bucket: this.bucket, Key: this.getKey(key) }),
    );
    /* eslint-enable @typescript-eslint/naming-convention */
  }

  private getKey(key: string): string {
    return [...this.namespace, key].join("/");
  }
}
