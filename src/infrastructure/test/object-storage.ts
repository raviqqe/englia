import { type Mocked, vi } from "vitest";
import { ObjectStorage } from "../object-storage.js";
import { ByteStream } from "../byte-stream.js";

export const objectStorage: Mocked<ObjectStorage> = {
  delete: vi.fn(async (_: string) => {}),
  get: vi.fn(async (_: string) => null),
  set: vi.fn(async (_: ByteStream) => ""),
};
