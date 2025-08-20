import type { HttpClient, HttpRequestOptions } from "./http-client.js";
import { HttpError } from "./http-error.js";

export class FetchHttpClient implements HttpClient {
  private readonly headers: HeadersInit;

  public constructor(headers?: HeadersInit) {
    this.headers = headers ?? {};
  }

  public async fetch(
    url: string,
    options?: HttpRequestOptions,
  ): Promise<Response> {
    const response = await fetch(url, {
      ...options,
      headers: {
        ...this.convertHeaders(this.headers),
        ...this.convertHeaders(options?.headers ?? {}),
      },
    });

    if (response.status >= 400) {
      throw new HttpError(new Error("Failed to fetch"), response.status);
    }

    return response;
  }

  private convertHeaders(headers: HeadersInit): Record<string, string> {
    return Object.fromEntries(new Headers(headers).entries());
  }
}
