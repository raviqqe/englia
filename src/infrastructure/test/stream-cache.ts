import { Mocked } from "vitest";
import { ByteStream, StreamCache } from "../stream-cache.js";
import { DeletableCache } from "../deletable-cache.js";
import { vi } from "vitest";

export const streamCache: Mocked<StreamCache & DeletableCache> = {
  get: vi.fn(async (_: string) => null),
  getOrSet: vi.fn(async (_key: string, callback: () => Promise<ByteStream>) => {
    return callback();
  }),
  set: vi.fn((_key: string, _value: ReadableStream) => {}),
  delete: vi.fn(async (_: string) => {}),
};
