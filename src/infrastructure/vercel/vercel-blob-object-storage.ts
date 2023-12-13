import { put, del } from "@vercel/blob";
import { type ByteStream } from "../byte-stream.js";
import { type ObjectStorage } from "../object-storage.js";

export class VercelBlobObjectStorage implements ObjectStorage {
  constructor(private readonly namespace: string[]) {}

  public async get(id: string): Promise<ByteStream | undefined> {
    const response = await fetch(id);

    return response?.body ?? undefined;
  }

  public async set(value: ByteStream): Promise<string> {
    // TODO Make the access private when it is supported.
    // https://vercel.com/docs/storage/vercel-blob/using-blob-sdk#put
    return (await put(this.namespace.join("/"), value, { access: "public" }))
      .url;
  }

  public async delete(id: string): Promise<void> {
    await del(id);
  }
}
