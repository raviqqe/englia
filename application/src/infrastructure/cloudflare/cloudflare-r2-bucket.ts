import type { Bucket } from "../bucket.js";
import type { ByteStream } from "../byte-stream.js";
import { CloudflareBinder } from "./cloudflare-binder.js";

export class CloudflareR2Bucket implements Bucket {
  readonly #namespace: string[];

  constructor(namespace: string[]) {
    this.#namespace = namespace;
  }

  async get(key: string): Promise<ByteStream | undefined> {
    return (await CloudflareBinder.r2.get(this.#buildKey(key)))?.body;
  }

  async set(key: string, value: Uint8Array): Promise<void> {
    await CloudflareBinder.r2.put(this.#buildKey(key), value);
  }

  async delete(key: string): Promise<void> {
    await CloudflareBinder.r2.delete(this.#buildKey(key));
  }

  #buildKey(key: string): string {
    return [...this.#namespace, key].join("/");
  }
}
