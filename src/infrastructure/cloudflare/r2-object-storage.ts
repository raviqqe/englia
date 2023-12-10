import { ObjectStorage } from "../object-storage.js";

export class CloudflareR2ObjectStorage implements ObjectStorage {
  constructor() {}

  public get(id: string): Promise<ByteStream | null> {}

  public set(value: ByteStream): Promise<string> {}

  public delete(id: string): Promise<void> {}
}
