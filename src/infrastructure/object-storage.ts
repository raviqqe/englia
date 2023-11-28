import { type ByteStream } from "./stream-cache.js";

export interface ObjectStorage {
  get(id: string): Promise<ByteStream | null>;
  set(value: ByteStream): Promise<string>;
  delete(id: string): Promise<void>;
}
