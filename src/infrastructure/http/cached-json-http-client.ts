import { type IJsonHttpClient } from "./json-http-client";
import { type Cache } from "@/infrastructure/cache";

export class CachedJsonHttpClient implements IJsonHttpClient {
  constructor(
    private readonly client: IJsonHttpClient,
    private readonly cache: Cache<unknown>
  ) {}

  public async get(url: string): Promise<unknown> {
    return this.cache.getOrSet(url, () => this.client.get(url));
  }
}
