import type { ByteStream } from "./byte-stream.js";

export interface ObjectStorage {
  delete(id: string): Promise<void>;
  get(id: string): Promise<ByteStream | undefined>;
  set(value: ByteStream): Promise<string>;
}
