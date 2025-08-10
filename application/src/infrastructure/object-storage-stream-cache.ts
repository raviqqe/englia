import type { ByteStream } from "./byte-stream.js";
import type { Cache } from "./cache.js";
import type { DeletableCache } from "./deletable-cache.js";
import type { ObjectStorage } from "./object-storage.js";
import { StreamCache } from "./stream-cache.js";

export class ObjectStorageStreamCache
  extends StreamCache
  implements DeletableCache
{
  private readonly cache: Cache<string> & DeletableCache;
  private readonly storage: ObjectStorage;

  public constructor(
    cache: Cache<string> & DeletableCache,
    storage: ObjectStorage,
  ) {
    super();

    this.cache = cache;
    this.storage = storage;
  }

  public async get(key: string): Promise<ByteStream | undefined> {
    const id = await this.cache.get(key);

    return id ? this.storage.get(id) : undefined;
  }

  public async set(key: string, value: ByteStream): Promise<void> {
    await this.cache.set(key, await this.storage.set(value));
  }

  public async delete(key: string): Promise<void> {
    const id = await this.cache.get(key);

    if (!id) {
      return;
    }

    await this.cache.delete(key);
    await this.storage.delete(id);
  }
}
