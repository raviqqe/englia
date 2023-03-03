import { got, HTTPError } from "got";
import { HttpError } from "./http-error";
import { type IJsonHttpClient } from "./json-http-client";

export class GotJsonHttpClient implements IJsonHttpClient {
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
