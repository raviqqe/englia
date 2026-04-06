import { AsyncLocalStorage } from "node:async_hooks";
import type { KVNamespace } from "@cloudflare/workers-types";

export class CloudflareBinder {
  static readonly #kvStorage = new AsyncLocalStorage<KVNamespace>();
  readonly #kv: KVNamespace;

  constructor(kv: KVNamespace) {
    this.#kv = kv;
  }

  static get kv(): KVNamespace {
    const kv = CloudflareBinder.#kvStorage.getStore();

    if (!kv) {
      throw new Error("KV namespace not initialized");
    }

    return kv;
  }

  run<T>(callback: () => T): T {
    return CloudflareBinder.#kvStorage.run(this.#kv, callback);
  }
}
