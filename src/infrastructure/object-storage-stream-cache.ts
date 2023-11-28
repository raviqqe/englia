import { Cache } from "./cache.js";
import { ObjectStorage } from "./object-storage.js";
import { ByteStream, StreamCache } from "./stream-cache.js";

export class ObjectStorageStreamCache extends StreamCache {
  constructor(
    private readonly cache: Cache<string>,
    private readonly storage: ObjectStorage,
  ) {
    super();
  }

  public async get(key: string): Promise<ByteStream | null> {
    const id = await this.cache.get(key);

    return id ? this.storage.get(id) : null;
  }

  public async set(key: string, value: ByteStream): Promise<void> {
    await this.cache.set(key, await this.storage.set(value));
  }
}
