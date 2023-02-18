import { IJsonHttpClient } from "./json-http-client";

export class FetchJsonHttpClient implements IJsonHttpClient {
  public async get(url: string): Promise<unknown> {
    return (await fetch(url)).json();
  }
}
