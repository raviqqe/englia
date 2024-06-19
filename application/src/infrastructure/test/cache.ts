import { type Mocked, vi } from "vitest";
import { type Cache } from "../cache.js";
import { type DeletableCache } from "../deletable-cache.js";

export const buildCache = <T>(): Mocked<Cache<T> & DeletableCache> => ({
  delete: vi.fn(async (_: string) => {}),
  get: vi.fn(async (_: string): Promise<T | undefined> => undefined),
  getOrSet: vi.fn(async (_key: string, callback: () => Promise<T>) =>
    callback(),
  ),
  set: vi.fn(async (_key: string, _value: T) => {}),
});
