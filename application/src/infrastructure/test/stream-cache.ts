import { type Mocked, vi } from "vitest";
import type { ByteStream } from "../byte-stream.js";
import type { DeletableCache } from "../deletable-cache.js";
import type { StreamCache } from "../stream-cache.js";

export const streamCache: Mocked<DeletableCache & StreamCache> = {
  delete: vi.fn(async (_: string) => {}),
  get: vi.fn(async (_: string): Promise<ByteStream | undefined> => undefined),
  getOrSet: vi.fn(async (_key: string, callback: () => Promise<ByteStream>) =>
    callback(),
  ),
  set: vi.fn(async (_key: string, _value: ReadableStream) => {}),
};
