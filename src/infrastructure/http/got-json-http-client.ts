import ky, { HTTPError } from "ky-universal";
import { HttpError } from "./http-error";
import { type JsonHttpClient } from "./json-http-client";

export class GotJsonHttpClient implements JsonHttpClient {
  public async get(url: string): Promise<unknown> {
    try {
      return (await ky.get(url)).json();
    } catch (error) {
      if (error instanceof HTTPError) {
        throw new HttpError(error, error.response.status);
      }

      throw error;
    }
  }
}
