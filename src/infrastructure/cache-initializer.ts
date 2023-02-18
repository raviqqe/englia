import { ITextHttpClient } from "./http";
import { ILogger } from "./logger";
import { PopularWordFetcher } from "./popular-word-fetcher";

export class CacheInitializer {
  constructor(
    private readonly popularWordFetcher: PopularWordFetcher,
    private readonly client: ITextHttpClient,
    private readonly logger: ILogger,
    private readonly domain: string
  ) {}

  public async initialize(): Promise<void> {
    const words = await this.popularWordFetcher.fetch();

    for (const [index, word] of words.entries()) {
      await this.client.get(this.createUrl(word));

      this.logger.log({ index, total: words.length });
    }
  }

  private createUrl(word: string): string {
    return `https://${this.domain}/search/${word}`;
  }
}
