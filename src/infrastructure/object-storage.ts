import { type ByteStream } from "./byte-stream.js";

export interface ObjectStorage {
  get(id: string): Promise<ByteStream | null>;
  set(value: ByteStream): Promise<string>;
  delete(id: string): Promise<void>;
}
