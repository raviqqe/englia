import { PopularWordFetcher } from "./popular-word-fetcher";
import { ITextHttpClient } from "./text-http-client";

export class CacheInitializer {
  constructor(
    private readonly popularWordFetcher: PopularWordFetcher,
    private readonly client: ITextHttpClient,
    private readonly domain: string
  ) {}

  public async initialize(): Promise<void> {
    for (const word of await this.popularWordFetcher.fetch()) {
      await this.client.get(this.createUrl(word));
    }
  }

  private createUrl(word: string): string {
    return `https://${this.domain}/search/${word}`;
  }
}
