import type { ByteStream } from "../byte-stream.js";

export interface R2Bucket {
  get(key: string): Promise<{ body: ByteStream } | null>;
  put(key: string, value: Uint8Array): Promise<unknown>;
  delete(key: string): Promise<void>;
}
