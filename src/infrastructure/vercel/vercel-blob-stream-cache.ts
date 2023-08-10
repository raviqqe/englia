import { type DeletableCache } from "../deletable-cache.js";
import { type ByteStream, StreamCache } from "../stream-cache.js";
import { type VercelBlob } from "./vercel-blob.js";

export class VercelBlobStreamCache
  extends StreamCache
  implements DeletableCache
{
  constructor(private readonly blob: VercelBlob) {
    super();
  }

  public async get(key: string): Promise<ByteStream | null> {
    const response = await this.blob.get(key);

    if (!response) {
      return null;
    }

    return response.body;
  }

  public async set(key: string, value: ByteStream): Promise<void> {
    await this.blob.put(key, value);
  }

  public async delete(key: string): Promise<void> {
    await this.blob.delete(key);
  }
}
