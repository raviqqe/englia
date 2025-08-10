import { Cache } from "../cache.js";
import type { DeletableCache } from "../deletable-cache.js";
import { buildKey } from "../redis/utility.js";
import { CloudflareBinder } from "./cloudflare-binder.js";

export class CloudflareBindingKvCache<T>
  extends Cache<T>
  implements DeletableCache
{
  private readonly namespace: string[];

  public constructor(namespace: string[]) {
    super();

    this.namespace = namespace;
  }

  public async get(key: string): Promise<T | undefined> {
    const value = await CloudflareBinder.kv.get(this.buildKey(key));

    return value ? (JSON.parse(value) as T) : undefined;
  }

  public async set(key: string, value: T): Promise<void> {
    await CloudflareBinder.kv.put(this.buildKey(key), JSON.stringify(value));
  }

  public async delete(key: string): Promise<void> {
    await CloudflareBinder.kv.delete(this.buildKey(key));
  }

  private buildKey(key: string): string {
    return buildKey(this.namespace, key);
  }
}
