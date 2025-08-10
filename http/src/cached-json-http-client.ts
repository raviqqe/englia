import type { Cache } from "./cache.js";
import type { JsonHttpClient } from "./json-http-client.js";

export class CachedJsonHttpClient implements JsonHttpClient {
  private readonly client: JsonHttpClient;
  private readonly cache: Cache<unknown>;

  public constructor(client: JsonHttpClient, cache: Cache<unknown>) {
    this.client = client;
    this.cache = cache;
  }

  public async fetch(url: string): Promise<unknown> {
    return this.cache.getOrSet(url, () => this.client.fetch(url));
  }
}
