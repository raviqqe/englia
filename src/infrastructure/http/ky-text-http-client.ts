import ky, { HTTPError } from "ky";
import { HttpError } from "./http-error.js";
import { type TextHttpClient } from "./text-http-client.js";

export class KyTextHttpClient implements TextHttpClient {
  public async get(url: string): Promise<string> {
    try {
      return await (await ky.get(url)).text();
    } catch (error) {
      if (error instanceof HTTPError) {
        throw new HttpError(error, error.response.status);
      }

      throw error;
    }
  }
}
