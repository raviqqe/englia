import { HttpError } from "./http-error.js";
import { type JsonHttpClient } from "./json-http-client.js";

export class KyJsonHttpClient implements JsonHttpClient {
  public async get(url: string): Promise<unknown> {
    // TODO Ky somehow doesn't work here. It actually returns the first response
    // despite of whatever URLs it receives.
    // Is it due to `fetch` injection by Next.js?
    const response = await fetch(url);

    if (response.status >= 400) {
      throw new HttpError(new Error("failed to fetch"), response.status);
    }

    return response.json();
  }
}
