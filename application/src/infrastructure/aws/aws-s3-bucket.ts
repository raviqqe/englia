import { AwsClient } from "aws4fetch";
import type { ByteStream } from "../byte-stream.js";

export class AwsS3Bucket {
  private readonly bucket: string;
  private readonly namespace: string[];
  private readonly client: AwsClient;
  private readonly endpoint: string;

  public constructor({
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
    this.endpoint = endpoint;
    this.namespace = namespace;
    this.client = new AwsClient({
      accessKeyId,
      secretAccessKey,
      service: "s3",
    });
  }

  public async get(key: string): Promise<ByteStream | undefined> {
    const response = await this.client.fetch(
      `${this.endpoint}/${this.bucket}/${this.getKey(key)}`,
    );

    if (response.status === 404) {
      return undefined;
    } else if (!response.ok) {
      throw new Error(`Failed to fetch object: ${response.statusText}`);
    }

    return response.body as unknown as ByteStream;
  }

  public async set(key: string, value: Uint8Array): Promise<void> {
    const response = await this.client.fetch(
      `${this.endpoint}/${this.bucket}/${this.getKey(key)}`,
      {
        body: value as Uint8Array<ArrayBuffer>,
        method: "put",
      },
    );

    if (!response.ok) {
      throw new Error(`Failed to upload object: ${response.statusText}`);
    }
  }

  public async delete(key: string): Promise<void> {
    const response = await this.client.fetch(
      `${this.endpoint}/${this.bucket}/${this.getKey(key)}`,
      { method: "delete" },
    );

    if (!response.ok) {
      throw new Error(`Failed to delete object: ${response.statusText}`);
    }
  }

  private getKey(key: string): string {
    return [...this.namespace, key].map(encodeURIComponent).join("/");
  }
}
