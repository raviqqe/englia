import { ByteStream, StreamCache } from "./stream-cache.js";
import { head, put } from "@vercel/blob";
import ky from "ky";

export class VercelBlobStreamCache extends StreamCache {
  constructor(private readonly namespace: string) {
    super();
  }

  public async get(key: string): Promise<ByteStream | null> {
    const metadata = await head(this.getPath(key));

    return metadata && (await ky.get(metadata.url)).body;
  }

  public set(key: string, value: ByteStream): void {
    // TODO Make the access private when it is supported.
    // https://vercel.com/docs/storage/vercel-blob/using-blob-sdk#put
    void put(this.getPath(key), value, { access: "public" });
  }

  private getPath(key: string): string {
    return `${this.namespace}/${key}`;
  }
}
