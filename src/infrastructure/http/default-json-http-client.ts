import { type HttpClient } from "./http-client.js";
import { type JsonHttpClient } from "./json-http-client.js";

export class DefaultJsonHttpClient implements JsonHttpClient {
  constructor(private readonly client: HttpClient) {}

  public async get(url: string): Promise<unknown> {
    return (await this.client.fetch(url)).json();
  }
}
