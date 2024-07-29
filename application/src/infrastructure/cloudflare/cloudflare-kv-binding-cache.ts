import { Cache } from "../cache.js";
import { type DeletableCache } from "../deletable-cache.js";
import { type KVNamespace } from "@cloudflare/workers-types";
import { AsyncLocalStorage } from "node:async_hooks";

export class CloudflareKvBindingCache<T>
  extends Cache<T>
  implements DeletableCache
{
  public static storage = new AsyncLocalStorage<KVNamespace>();

  public async get(key: string): Promise<T | undefined> {
    const value = await this.store.get(key);

    return value ? JSON.parse(value) : undefined;
  }

  public async set(key: string, value: T): Promise<void> {
    await this.store.put(key, JSON.stringify(value));
  }

  public async delete(key: string): Promise<void> {
    await this.store.delete(key);
  }

  private get store(): KVNamespace {
    const namespace = CloudflareKvBindingCache.storage.getStore();

    if (!namespace) {
      throw new Error("KV namespace not initialized");
    }

    return namespace;
  }
}
