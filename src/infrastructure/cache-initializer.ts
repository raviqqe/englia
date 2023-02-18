import { PopularWordFetcher } from "./popular-word-fetcher";
import { IReadOnlyHttpClient } from "./read-only-http-client";

export class CacheInitializer {
  constructor(
    private readonly client: IReadOnlyHttpClient,
    private readonly domain: string
  ) {}

  public async initialize(): Promise<void> {
    for (const word of await new PopularWordFetcher().fetch()) {
      await this.client.get(this.createUrl(word));
    }
  }

  private createUrl(word: string): string {
    return `https://${this.domain}/search/${word}`;
  }
}
