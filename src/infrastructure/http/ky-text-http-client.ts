import { HttpError } from "./http-error.js";
import { type TextHttpClient } from "./text-http-client.js";

export class KyTextHttpClient implements TextHttpClient {
  public async get(url: string): Promise<string> {
    const response = await fetch(url);

    if (response.status >= 400) {
      throw new HttpError(new Error("Failed to fetch"), response.status);
    }

    return response.text();
  }
}
