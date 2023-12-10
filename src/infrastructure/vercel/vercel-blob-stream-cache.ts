import { type ByteStream } from "../byte-stream.js";
import { type DeletableCache } from "../deletable-cache.js";
import { StreamCache } from "../stream-cache.js";
import { type VercelBlob } from "./vercel-blob.js";

export class VercelBlobStreamCache
  extends StreamCache
  implements DeletableCache
{
  constructor(private readonly blob: VercelBlob) {
    super();
  }

  public async get(key: string): Promise<ByteStream | undefined> {
    const response = await this.blob.get(key);

    return response?.body ?? undefined;
  }

  public async set(key: string, value: ByteStream): Promise<void> {
    await this.blob.put(key, value);
  }

  public async delete(key: string): Promise<void> {
    await this.blob.delete(key);
  }
}
