import { AsyncLocalStorage } from "node:async_hooks";
import { type KVNamespace } from "@cloudflare/workers-types";

export class CloudflareBinder {
  public static storage = new AsyncLocalStorage<KVNamespace>();

  constructor() {}

  public run<T>(callback: () => T): T {
    return callback();
  }
}
