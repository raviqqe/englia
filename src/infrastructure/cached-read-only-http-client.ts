import { ICache } from "./cache";
import { IReadOnlyHttpClient } from "./read-only-http-client";

export class CachedReadOnlyHttpClient implements IReadOnlyHttpClient {
  constructor(
    private readonly client: IReadOnlyHttpClient,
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
