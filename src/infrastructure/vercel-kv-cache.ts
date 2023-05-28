import { kv } from "@vercel/kv";
import { Cache } from "./cache.js";

export class VercelKvCache<T> extends Cache<T> {
  constructor(
    private readonly namespace: string,
    private readonly expiry: number
  ) {
    super();
  }

  public async get(key: string): Promise<T | null> {
    return kv.get(this.buildKey(key));
  }

  public async set(key: string, value: T): Promise<void> {
    await kv.set(this.buildKey(key), value, { ex: this.expiry });
  }

  private buildKey(key: string): string {
    return `${this.namespace}:${key}`.replace(/\s/g, "_");
  }
}
