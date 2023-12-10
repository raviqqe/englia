import {
  DeleteObjectCommand,
  GetObjectCommand,
  PutObjectCommand,
  S3Client,
} from "@aws-sdk/client-s3";
import { toUint8Array } from "@raviqqe/loscore/async";
import { type ByteStream } from "../byte-stream.js";
import { StreamCache } from "../stream-cache.js";

export class AwsS3StreamCache extends StreamCache {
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

  public async get(key: string): Promise<ByteStream | null> {
    try {
      /* eslint-disable @typescript-eslint/naming-convention */
      const { Body } = await this.client.send(
        new GetObjectCommand({ Bucket: this.bucket, Key: this.getKey(key) }),
      );
      /* eslint-enable @typescript-eslint/naming-convention */

      return Body?.transformToWebStream() ?? null;
    } catch (error) {
      // eslint-disable-next-line @typescript-eslint/naming-convention
      if ((error as { Code: string }).Code === "NoSuchKey") {
        return null;
      }

      throw error;
    }
  }

  public async set(key: string, value: ByteStream): Promise<void> {
    const array = await toUint8Array(value);

    /* eslint-disable @typescript-eslint/naming-convention */
    await this.client.send(
      new PutObjectCommand({
        Body: array,
        Bucket: this.bucket,
        ContentLength: array.length,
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
