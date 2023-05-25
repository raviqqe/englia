import { Cache } from "./cache";
import kv from "@vercel/kv";

export class VercelKvCache<T> extends Cache<T> {
  constructor(private readonly namespace: string) {
    super();
  }

  public async get(key: string): Promise<T | null> {
    return kv.get(this.buildKey(key));
  }

  public async set(key: string, value: T): Promise<void> {
    await kv.set(this.buildKey(key), value);
  }

  private buildKey(key: string): string {
    return `${this.namespace}:${key}`;
  }
}
