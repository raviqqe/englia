import { type Mocked, vi } from "vitest";
import { type Cache } from "../cache.js";

export const buildCache = <T>(): Mocked<Cache<T>> => ({
  get: vi.fn(async (_: string) => null),
  getOrSet: vi.fn(async (_key: string, _callback: () => Promise<T>) => {
    throw new Error("Not implemented");
  }),
  set: vi.fn(async (_key: string, _value: T) => {}),
});
