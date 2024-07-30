import { type KVNamespace } from "@cloudflare/workers-types";
import { CloudflareKvBindingCache } from "./cloudflare-kv-binding-cache.js";

export class CloudflareBinder {
  constructor(private readonly kv: KVNamespace) {}

  public run<T>(callback: () => T): T {
    return CloudflareKvBindingCache.storage.run(this.kv, callback);
  }
}
