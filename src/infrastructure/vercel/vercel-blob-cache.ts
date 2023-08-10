import { del, head, list, put } from "@vercel/blob";
import ky from "ky";
import { Cache } from "../cache.js";

export class VercelBlobCache<T> extends Cache<T> {
  constructor(private readonly namespace: string) {
    super();
  }

  public async get(key: string): Promise<T | null> {
    const url = await this.fetchUrl(key);

    if (!url) {
      return null;
    }

    const metadata = await head(url);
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
    const url = await this.fetchUrl(key);

    if (!url) {
      return;
    }

    await del(url);
  }

  private async fetchUrl(key: string): Promise<string | null> {
    return (await list({ prefix: this.getPrefix(key) })).blobs[0]?.url ?? null;
  }

  private getPath(key: string): string {
    return `${this.getPrefix(key)}data.txt`;
  }

  private getPrefix(key: string): string {
    return `${this.namespace}/${encodeURIComponent(key)}/`;
  }
}
