import { ByteStream } from "../byte-stream.js";
import { ObjectStorage } from "../object-storage.js";
import { S3Client } from "@aws-sdk/client-s3";

export class CloudflareR2ObjectStorage implements ObjectStorage {
  private readonly client: S3Client;

  constructor() {
    this.client = new S3Client({});
  }

  public async get(id: string): Promise<ByteStream | null> {
    return null;
  }

  public async set(value: ByteStream): Promise<string> {
    return "";
  }

  public async delete(id: string): Promise<void> {}
}
