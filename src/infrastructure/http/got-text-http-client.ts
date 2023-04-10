import ky, { HTTPError } from "ky-universal";
import { HttpError } from "./http-error";
import { type TextHttpClient } from "./text-http-client";

export class GotTextHttpClient implements TextHttpClient {
  public async get(url: string): Promise<string> {
    try {
      return (await ky.get(url)).text();
    } catch (error) {
      if (error instanceof HTTPError) {
        throw new HttpError(error, error.response.status);
      }

      throw error;
    }
  }
}
