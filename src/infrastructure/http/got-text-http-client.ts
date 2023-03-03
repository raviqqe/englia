import { got, HTTPError } from "got";
import { HttpError } from "./http-error.js";
import { type ITextHttpClient } from "./text-http-client.js";

export class GotTextHttpClient implements ITextHttpClient {
  public async get(url: string): Promise<string> {
    try {
      return (await got.get(url)).body;
    } catch (error) {
      if (error instanceof HTTPError) {
        throw new HttpError(error, error.response.statusCode);
      }

      throw error;
    }
  }
}
