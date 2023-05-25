import { Cache } from "./cache";
import kv from "@vercel/kv";

export class VercelKvCache<T> extends Cache<T> {
  public async get(key: string): Promise<T | null> {
    return kv.get(key);
  }

  public async set(key: string, value: T): Promise<void> {
    await kv.set(key, value);
  }
}
