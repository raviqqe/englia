import { Cache } from "../cache.js";
import { type VercelBlob } from "./vercel-blob.js";

export class VercelBlobCache<T> extends Cache<T> {
  constructor(private readonly blob: VercelBlob) {
    super();
  }

  public async get(key: string): Promise<T | null> {
    const response = await this.blob.get(key);

    if (!response) {
      return null;
    }

    return (await response.json()) as T;
  }

  public async set(key: string, value: T): Promise<void> {
    await this.blob.put(key, JSON.stringify(value), {
      contentType: "application/json",
    });
  }

  public async delete(key: string): Promise<void> {
    await this.blob.delete(key);
  }
}
