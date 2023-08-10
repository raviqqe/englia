import { del, head, list, put } from "@vercel/blob";
import ky from "ky";
import { type DeletableCache } from "../deletable-cache.js";
import { type ByteStream, StreamCache } from "../stream-cache.js";

export class VercelBlobStreamCache
  extends StreamCache
  implements DeletableCache
{
  constructor(private readonly namespace: string) {
    super();
  }

  public async get(key: string): Promise<ByteStream | null> {
    const url = await this.fetchUrl(key);

    if (!url) {
      return null;
    }

    const metadata = await head(url);
    return metadata && (await ky.get(metadata.url)).body;
  }

  public set(key: string, value: ByteStream): void {
    // TODO Make the access private when it is supported.
    // https://vercel.com/docs/storage/vercel-blob/using-blob-sdk#put
    void put(this.getPath(key), value, { access: "public" });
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
