import { got, HTTPError } from "got";
import { HttpError } from "./http-error";
import { type JsonHttpClient } from "./json-http-client";

export class GotJsonHttpClient implements JsonHttpClient {
  public async get(url: string): Promise<unknown> {
    try {
      return (await got.get(url, { responseType: "json" })).body;
    } catch (error) {
      if (error instanceof HTTPError) {
        throw new HttpError(error, error.response.statusCode);
      }

      throw error;
    }
  }
}
