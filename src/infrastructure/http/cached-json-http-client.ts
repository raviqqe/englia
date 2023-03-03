import { type IJsonHttpClient } from "./json-http-client.js";
import { type ICache } from "@/infrastructure/cache.js";

export class CachedJsonHttpClient implements IJsonHttpClient {
  constructor(
    private readonly client: IJsonHttpClient,
    private readonly cache: ICache<unknown>
  ) {}

  public async get(url: string): Promise<unknown> {
    const cached = await this.cache.get(url);

    if (cached) {
      return cached;
    }

    const response = await this.client.get(url);

    await this.cache.set(url, response);

    return response;
  }
}
