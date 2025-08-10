import type { HttpClient } from "./http-client.js";
import type { TextHttpClient } from "./text-http-client.js";

export class DefaultTextHttpClient implements TextHttpClient {
  private readonly client: HttpClient;

  public constructor(client: HttpClient) {
    this.client = client;
  }

  public async fetch(url: string): Promise<string> {
    return (await this.client.fetch(url)).text();
  }
}
