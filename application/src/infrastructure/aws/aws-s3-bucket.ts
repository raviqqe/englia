import {
  DeleteObjectCommand,
  GetObjectCommand,
  NoSuchKey,
  PutObjectCommand,
  S3Client,
} from "@aws-sdk/client-s3";
import type { ByteStream } from "../byte-stream.js";

export class AwsS3Bucket {
  private readonly bucket: string;
  private readonly namespace: string[];
  private readonly client: S3Client;

  constructor({
    accessKeyId,
    bucket,
    endpoint,
    namespace,
    secretAccessKey,
  }: {
    accessKeyId: string;
    bucket: string;
    endpoint: string;
    namespace: string[];
    secretAccessKey: string;
  }) {
    this.bucket = bucket;
    this.namespace = namespace;
    this.client = new S3Client({
      credentials: {
        accessKeyId,
        secretAccessKey,
      },
      endpoint,
      region: "auto",
      requestChecksumCalculation: "WHEN_REQUIRED",
      responseChecksumValidation: "WHEN_REQUIRED",
    });
  }

  public async get(key: string): Promise<ByteStream | undefined> {
    try {
      /* eslint-disable @typescript-eslint/naming-convention */
      const { Body } = await this.client.send(
        new GetObjectCommand({ Bucket: this.bucket, Key: this.getKey(key) }),
      );
      /* eslint-enable @typescript-eslint/naming-convention */

      return Body?.transformToWebStream();
    } catch (error) {
      if (error instanceof NoSuchKey) {
        return undefined;
      }

      throw error;
    }
  }

  public async set(key: string, value: Uint8Array): Promise<void> {
    /* eslint-disable @typescript-eslint/naming-convention */
    await this.client.send(
      new PutObjectCommand({
        Body: value,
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
    return [...this.namespace, key].map(encodeURIComponent).join("/");
  }
}
