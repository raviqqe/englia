import { type PutCommandOptions, del, list, put } from "@vercel/blob";
import { HttpError } from "../http.js";

export class VercelBlob {
  constructor(private readonly namespace: string) {}

  public async get(key: string): Promise<Response | null> {
    const url = await this.fetchUrl(key);

    if (!url) {
      return null;
    }

    const response = await fetch(url);

    // TODO Somehow, Ky doesn't work well here as well as `KyJsonHttpClient`.
    if (response.status >= 400) {
      throw new HttpError(new Error("failed to fetch"), response.status);
    }

    return response;
  }

  public async put(
    key: string,
    value: string | ReadableStream,
    options: Pick<PutCommandOptions, "contentType"> = {},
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
    return (await list({ prefix: this.getPrefix(key) })).blobs[0]?.url ?? null;
  }

  private getPath(key: string): string {
    return `${this.getPrefix(key)}/data`;
  }

  private getPrefix(key: string): string {
    return `${this.namespace}/${encodeURIComponent(key)}`;
  }
}
