import { AsyncLocalStorage } from "node:async_hooks";
import type { KvNamespace } from "./kv-namespace.js";
import type { R2Bucket } from "./r2-bucket.js";

interface Bindings {
  kv: KvNamespace;
  r2: R2Bucket;
}

export class CloudflareBinder {
  static readonly #storage = new AsyncLocalStorage<Bindings>();
  readonly #bindings: Bindings;

  constructor({ kv, r2 }: Bindings) {
    this.#bindings = { kv, r2 };
  }

  static get kv(): KvNamespace {
    return CloudflareBinder.#current.kv;
  }

  static get r2(): R2Bucket {
    return CloudflareBinder.#current.r2;
  }

  static get #current(): Bindings {
    const bindings = CloudflareBinder.#storage.getStore();

    if (!bindings) {
      throw new Error("Cloudflare bindings not initialized");
    }

    return bindings;
  }

  run<T>(callback: () => T): T {
    return CloudflareBinder.#storage.run(this.#bindings, callback);
  }
}
