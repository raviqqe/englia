import { type Mocked, vi } from "vitest";
import { Cache } from "../cache";

export const buildCache = <T>(): Mocked<Cache<T>> => ({
  get: vi.fn(async (_: string) => null),
  set: vi.fn(async (_key: string, _value: T) => {}),
  getOrSet: vi.fn(async (_key: string, _callback: () => Promise<T>) => {
    throw new Error("Not implemented");
  }),
});
