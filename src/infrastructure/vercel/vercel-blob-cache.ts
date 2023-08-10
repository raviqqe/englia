import { del, head, put } from "@vercel/blob";
import ky from "ky";
import { Cache } from "../cache.js";

export class VercelBlobCache<T> extends Cache<T> {
  constructor(
    private readonly baseUrl: string,
    private readonly namespace: string,
  ) {
    super();
  }

  public async get(key: string): Promise<T | null> {
    const metadata = await head(this.getUrl(key));
    return metadata && ((await (await ky.get(metadata.url)).json()) as T);
  }

  public async set(key: string, value: T): Promise<void> {
    // TODO Make the access private when it is supported.
    // https://vercel.com/docs/storage/vercel-blob/using-blob-sdk#put
    await put(this.getPath(key), JSON.stringify(value), {
      access: "public",
      contentType: "application/json",
    });
  }

  public async delete(key: string): Promise<void> {
    const metadata = await head(this.getUrl(key));

    if (!metadata) {
      return;
    }

    await del(metadata.url);
  }

  private getUrl(key: string): string {
    return new URL(this.getPath(key), this.baseUrl).toString();
  }

  private getPath(key: string): string {
    return `${this.namespace}/${encodeURIComponent(key)}.txt`;
  }
}
