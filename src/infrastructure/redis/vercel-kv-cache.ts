import { kv } from "@vercel/kv";
import { Cache } from "../cache.js";
import { type DeletableCache } from "../deletable-cache.js";
import { buildKey } from "./utility.js";

export class VercelKvCache<T> extends Cache<T> implements DeletableCache {
  constructor(
    private readonly namespace: string,
    private readonly expiry?: number,
  ) {
    super();
  }

  public async get(key: string): Promise<T | undefined> {
    key = this.buildKey(key);

    return (await kv.exists(key))
      ? (await kv.get(key)) ?? undefined
      : undefined;
  }

  public async set(key: string, value: T): Promise<void> {
    await kv.set(
      this.buildKey(key),
      value,
      this.expiry ? { ex: this.expiry } : {},
    );
  }

  public async delete(key: string): Promise<void> {
    await kv.del(this.buildKey(key));
  }

  private buildKey(key: string): string {
    return buildKey([this.namespace], key);
  }
}
