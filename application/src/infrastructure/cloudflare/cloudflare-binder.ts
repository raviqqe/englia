import { AsyncLocalStorage } from "node:async_hooks";
import type { KVNamespace } from "@cloudflare/workers-types";

export class CloudflareBinder {
  private static readonly kvStorage = new AsyncLocalStorage<KVNamespace>();
  private readonly kv: KVNamespace;

  public constructor(kv: KVNamespace) {
    this.kv = kv;
  }

  public static get kv(): KVNamespace {
    const kv = CloudflareBinder.kvStorage.getStore();

    if (!kv) {
      throw new Error("KV namespace not initialized");
    }

    return kv;
  }

  public run<T>(callback: () => T): T {
    return CloudflareBinder.kvStorage.run(this.kv, callback);
  }
}
