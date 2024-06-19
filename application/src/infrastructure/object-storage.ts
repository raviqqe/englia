import { type ByteStream } from "./byte-stream.js";

export interface ObjectStorage {
  get(id: string): Promise<ByteStream | undefined>;
  set(value: ByteStream): Promise<string>;
  delete(id: string): Promise<void>;
}
