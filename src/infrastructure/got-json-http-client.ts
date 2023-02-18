import { IJsonHttpClient } from "./json-http-client";

export class GotJsonHttpClient implements IJsonHttpClient {
  public async get(url: string): Promise<unknown> {
    return (await fetch(url)).json();
  }
}
