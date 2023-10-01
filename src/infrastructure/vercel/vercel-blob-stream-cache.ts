import { type DeletableCache } from "../deletable-cache.js";
import { type ErrorReporter } from "../error-reporter.js";
import { type ByteStream, StreamCache } from "../stream-cache.js";
import { type VercelBlob } from "./vercel-blob.js";

export class VercelBlobStreamCache
  extends StreamCache
  implements DeletableCache
{
  constructor(
    private readonly blob: VercelBlob,
    private readonly errorReporter: ErrorReporter,
  ) {
    super();
  }

  public async get(key: string): Promise<ByteStream | null> {
    const response = await this.blob.get(key);

    return response?.body ?? null;
  }

  public async set(key: string, value: ByteStream): Promise<void> {
    try {
      await this.blob.put(key, value);
    } catch (error) {
      await this.errorReporter.report(error);
    }
  }

  public async delete(key: string): Promise<void> {
    await this.blob.delete(key);
  }
}
