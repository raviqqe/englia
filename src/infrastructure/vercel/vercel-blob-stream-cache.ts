import { type DeletableCache } from "../deletable-cache.js";
import { PromiseQueue } from "../promise-queue.js";
import { type ByteStream, StreamCache } from "../stream-cache.js";
import { type VercelBlob } from "./vercel-blob.js";

export class VercelBlobStreamCache
  extends StreamCache
  implements DeletableCache
{
  constructor(
    private readonly blob: VercelBlob,
    private readonly queue?: PromiseQueue,
  ) {
    super();
  }

  public async get(key: string): Promise<ByteStream | null> {
    const response = await this.blob.get(key);

    return response?.body ?? null;
  }

  public set(key: string, value: ByteStream): void {
    const promise = this.blob.put(key, value);
    this.queue?.push(promise);
  }

  public async delete(key: string): Promise<void> {
    await this.blob.delete(key);
  }
}
