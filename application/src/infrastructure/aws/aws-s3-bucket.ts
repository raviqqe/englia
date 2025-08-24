import { AwsClient } from "aws4fetch";
import type { ByteStream } from "../byte-stream.js";

export class AwsS3Bucket {
  private readonly bucket: string;
  private readonly namespace: string[];
  private readonly client: AwsClient;

  public constructor({
    accessKeyId,
    bucket,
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
    this.client = new AwsClient({
      accessKeyId,
      region: "auto",
      secretAccessKey,
      service: "s3",
    });
  }

  public async get(key: string): Promise<ByteStream | undefined> {
    try {
      const { Body } = await this.client.send(
        // biome-ignore lint/style/useNamingConvention: External API
        new GetObjectCommand({ Bucket: this.bucket, Key: this.getKey(key) }),
      );

      return Body?.transformToWebStream();
    } catch (error) {
      if (error instanceof NoSuchKey) {
        return undefined;
      }

      throw error;
    }
  }

  public async set(key: string, value: Uint8Array): Promise<void> {
    await this.client.send(
      new PutObjectCommand({
        // biome-ignore-start lint/style/useNamingConvention: External API
        Body: value,
        Bucket: this.bucket,
        Key: this.getKey(key),
        // biome-ignore-end lint/style/useNamingConvention: External API
      }),
    );
  }

  public async delete(key: string): Promise<void> {
    await this.client.send(
      // biome-ignore lint/style/useNamingConvention: External API
      new DeleteObjectCommand({ Bucket: this.bucket, Key: this.getKey(key) }),
    );
  }

  private getKey(key: string): string {
    return [...this.namespace, key].map(encodeURIComponent).join("/");
  }
}
