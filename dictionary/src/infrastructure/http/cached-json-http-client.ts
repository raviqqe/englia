import { type JsonHttpClient } from "./json-http-client.js";
import { type Cache } from "@/infrastructure/cache.js";

export class CachedJsonHttpClient implements JsonHttpClient {
  constructor(
    private readonly client: JsonHttpClient,
    private readonly cache: Cache<unknown>,
  ) {}

  public async fetch(url: string): Promise<unknown> {
    return this.cache.getOrSet(url, () => this.client.fetch(url));
  }
}
