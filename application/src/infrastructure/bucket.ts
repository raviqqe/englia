import type { ByteStream } from "./byte-stream.js";

export interface Bucket {
  get(key: string): Promise<ByteStream | undefined>;
  set(key: string, value: Uint8Array): Promise<void>;
  delete(key: string): Promise<void>;
}
