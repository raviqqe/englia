import { got } from "got";
import { IJsonHttpClient } from "./json-http-client";

export class GotJsonHttpClient implements IJsonHttpClient {
  public async get(url: string): Promise<unknown> {
    return (await got.get(url, { responseType: "json" })).body;
  }
}
