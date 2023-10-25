import { HttpError } from "./http-error.js";
import { type JsonHttpClient } from "./json-http-client.js";
import ky, { HTTPError } from "ky";

export class KyJsonHttpClient implements JsonHttpClient {
  public async get(url: string): Promise<unknown> {
    try {
      return await (await ky.get(url)).json();
    } catch (error) {
      if (error instanceof HTTPError) {
        throw new HttpError(error, error.response.status);
      }

      throw error;
    }
  }
}
