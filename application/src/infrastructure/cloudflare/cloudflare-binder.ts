import { type KVNamespace } from "@cloudflare/workers-types";
import { AsyncLocalStorage } from "node:async_hooks";

export class CloudflareBinder {
  private static kvStorage = new AsyncLocalStorage<KVNamespace>();

  public static get kv(): KVNamespace {
    const kv = this.kvStorage.getStore();

    if (!kv) {
      throw new Error("KV namespace not initialized");
    }

    return kv;
  }

  constructor(private readonly kv: KVNamespace) {}

  public run<T>(callback: () => T): T {
    return CloudflareBinder.kvStorage.run(this.kv, callback);
  }
}
