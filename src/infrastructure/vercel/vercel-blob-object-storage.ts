import { put, del } from "@vercel/blob";
import { type ObjectStorage } from "../object-storage.js";
import { type ByteStream } from "../stream-cache.js";

export class VercelBlobObjectStorage implements ObjectStorage {
  constructor(private readonly namespace: string) {}

  public async get(id: string): Promise<ByteStream | null> {
    const response = await fetch(id);

    return response?.body ?? null;
  }

  public async set(value: ByteStream): Promise<string> {
    // TODO Make the access private when it is supported.
    // https://vercel.com/docs/storage/vercel-blob/using-blob-sdk#put
    return (await put(this.namespace, value, { access: "public" })).url;
  }

  public async delete(id: string): Promise<void> {
    await del(id);
  }
}
