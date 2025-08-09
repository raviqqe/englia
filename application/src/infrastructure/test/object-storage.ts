import { type Mocked, vi } from "vitest";
import { type ByteStream } from "../byte-stream.js";
import { type ObjectStorage } from "../object-storage.js";

export const objectStorage: Mocked<ObjectStorage> = {
  delete: vi.fn(async (_: string) => {}),
  get: vi.fn(async (_: string): Promise<ByteStream | undefined> => undefined),
  set: vi.fn(async (_: ByteStream) => ""),
};
