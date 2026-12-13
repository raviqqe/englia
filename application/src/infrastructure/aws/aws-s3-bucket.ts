import { AwsClient } from "aws4fetch";
import type { Bucket } from "../bucket.js";
import type { ByteStream } from "../byte-stream.js";

export class AwsS3Bucket implements Bucket {
  readonly #bucket: string;
  readonly #namespace: string[];
  readonly #client: AwsClient;
  readonly #endpoint: string;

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
    this.#bucket = bucket;
    this.#endpoint = endpoint;
    this.#namespace = namespace;
    this.#client = new AwsClient({
      accessKeyId,
      secretAccessKey,
      service: "s3",
    });
  }

  async get(key: string): Promise<ByteStream | undefined> {
    const response = await this.#client.fetch(this.#getUrl(key));

    if (response.status === 404) {
      return undefined;
    } else if (!response.ok) {
      throw new Error(`Failed to fetch object: ${response.statusText}`);
    }

    return response.body ?? undefined;
  }

  async set(key: string, value: Uint8Array): Promise<void> {
    const response = await this.#client.fetch(this.#getUrl(key), {
      body: value as Uint8Array<ArrayBuffer>,
      method: "put",
    });

    if (!response.ok) {
      throw new Error(`Failed to upload object: ${response.statusText}`);
    }
  }

  async delete(key: string): Promise<void> {
    const response = await this.#client.fetch(this.#getUrl(key), {
      method: "delete",
    });

    if (!response.ok) {
      throw new Error(`Failed to delete object: ${response.statusText}`);
    }
  }

  #getUrl(key: string): string {
    return `${this.#endpoint}/${this.#bucket}/${[...this.#namespace, key].map(encodeURIComponent).join("/")}`;
  }
}
