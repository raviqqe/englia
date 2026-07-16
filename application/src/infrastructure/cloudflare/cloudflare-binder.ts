import { AsyncLocalStorage } from "node:async_hooks";
import type { KvNamespace } from "./kv-namespace.js";

export class CloudflareBinder {
  static readonly #kvStorage = new AsyncLocalStorage<KvNamespace>();
  readonly #kv: KvNamespace;

  constructor(kv: KvNamespace) {
    this.#kv = kv;
  }

  static get kv(): KvNamespace {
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
