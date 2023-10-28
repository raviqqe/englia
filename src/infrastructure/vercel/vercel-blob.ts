import { del, list, put } from "@vercel/blob";
import ky, { HTTPError } from "ky";
import { HttpError } from "../http/http-error.js";

export class VercelBlob {
  constructor(private readonly namespace: string) {}

  public async get(key: string): Promise<Response | null> {
    const url = await this.fetchUrl(key);

    if (!url) {
      return null;
    }

    try {
      return ky.get(url);
    } catch (error) {
      if (error instanceof HTTPError) {
        throw new HttpError(error, error.response.status);
      }

      throw error;
    }
  }

  public async put(
    key: string,
    value: string | ReadableStream,
    options: { contentType?: string } = {},
  ): Promise<void> {
    // TODO Make the access private when it is supported.
    // https://vercel.com/docs/storage/vercel-blob/using-blob-sdk#put
    await put(this.getPath(key), value, { ...options, access: "public" });
  }

  public async delete(key: string): Promise<void> {
    const url = await this.fetchUrl(key);

    if (!url) {
      return;
    }

    await del(url);
  }

  private async fetchUrl(key: string): Promise<string | null> {
    return (await list({ prefix: this.getPath(key) })).blobs[0]?.url ?? null;
  }

  private getPath(key: string): string {
    return `${this.namespace}/${btoa(key)}/data`;
  }
}
