import { type HttpClient, type HttpRequestOptions } from "./http-client.js";
import { HttpError } from "./http-error.js";

export class FetchHttpClient implements HttpClient {
  public async fetch(
    url: string,
    options?: HttpRequestOptions,
  ): Promise<Response> {
    const response = await fetch(url, options);

    if (response.status >= 400) {
      throw new HttpError(new Error("Failed to fetch"), response.status);
    }

    return response;
  }
}
