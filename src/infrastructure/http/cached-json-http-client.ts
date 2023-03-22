import { type JsonHttpClient } from "./json-http-client";
import { type Cache } from "@/infrastructure/cache";

export class CachedJsonHttpClient implements JsonHttpClient {
  constructor(
    private readonly client: JsonHttpClient,
    private readonly cache: Cache<unknown>
  ) {}

  public async get(url: string): Promise<unknown> {
    return this.cache.getOrSet(url, () => this.client.get(url));
  }
}
