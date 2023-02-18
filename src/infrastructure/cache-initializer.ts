import asyncPool from "tiny-async-pool";
import { ITextHttpClient } from "./http";
import { ILogger } from "./logger";
import { PopularWordFetcher } from "./popular-word-fetcher";

export class CacheInitializer {
  constructor(
    private readonly popularWordFetcher: PopularWordFetcher,
    private readonly client: ITextHttpClient,
    private readonly logger: ILogger,
    private readonly domain: string,
    private readonly concurrency: number
  ) {}

  public async initialize(offset?: number): Promise<void> {
    const words = await this.popularWordFetcher.fetch();

    for await (const index of asyncPool(
      this.concurrency,
      [...words.entries()],
      async ([index, word]) => {
        if (offset && index < offset) {
          return index;
        }

        await this.client.get(this.createUrl(word));
        return index;
      }
    )) {
      this.logger.log({ index, total: words.length });
    }
  }

  private createUrl(word: string): string {
    return `https://${this.domain}/search/${word}`;
  }
}
