import { ByteStream, StreamCache } from "./stream-cache.js";
import { head, put } from "@vercel/blob";
import ky from "ky";

export class VercelBlobStreamCache implements StreamCache {
  constructor(private readonly namespace: string) {}

  public async get(key: string): Promise<ByteStream | null> {
    const metadata = await head(this.getPath(key));

    return metadata && (await ky(metadata.url)).stream;
  }

  public set(key: string, value: ByteStream): void {
    void put(this.getPath(key), value, { access: "public" });
  }

  private getPath(key: string): string {
    return `${this.namespace}/${key}`;
  }
}
