import { ByteStream } from "../byte-stream.js";
import { ObjectStorage } from "../object-storage.js";

export class CloudflareR2ObjectStorage implements ObjectStorage {
  constructor() {}

  public async get(id: string): Promise<ByteStream | null> {
    return null;
  }

  public async set(value: ByteStream): Promise<string> {
    return "";
  }

  public async delete(id: string): Promise<void> {}
}
