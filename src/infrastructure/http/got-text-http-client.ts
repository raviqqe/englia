import { got } from "got";
import { ITextHttpClient } from "./text-http-client";

export class GotTextHttpClient implements ITextHttpClient {
  public async get(url: string): Promise<string> {
    return (await got.get(url)).body;
  }
}
