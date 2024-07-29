import { AsyncLocalStorage } from "node:async_hooks";
import { type KVNamespace } from "@cloudflare/workers-types";
import { Cache } from "../cache.js";
import { type DeletableCache } from "../deletable-cache.js";
import { buildKey } from "../redis/utility.js";

export class CloudflareKvBindingCache<T>
  extends Cache<T>
  implements DeletableCache
{
  public static storage = new AsyncLocalStorage<KVNamespace>();

  constructor(private readonly namespace: string[]) {
    super();
  }

  private get kv(): KVNamespace {
    const store = CloudflareKvBindingCache.storage.getStore();

    if (!store) {
      throw new Error("KV namespace not initialized");
    }

    return store;
  }

  public async get(key: string): Promise<T | undefined> {
    const value = await this.kv.get(this.buildKey(key));

    return value ? (JSON.parse(value) as T) : undefined;
  }

  public async set(key: string, value: T): Promise<void> {
    await this.kv.put(this.buildKey(key), JSON.stringify(value));
  }

  public async delete(key: string): Promise<void> {
    await this.kv.delete(this.buildKey(key));
  }

  private buildKey(key: string): string {
    return buildKey(this.namespace, key);
  }
}
