import { HttpError } from "./http-error.js";
import { type JsonHttpClient } from "./json-http-client.js";

export class KyJsonHttpClient implements JsonHttpClient {
  public async get(url: string): Promise<unknown> {
    const response = await fetch(url);

    if (response.status >= 400) {
      throw new HttpError(new Error("failed to fetch"), response.status);
    }

    return response.json();
  }
}
