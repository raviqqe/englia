import asyncPool from "tiny-async-pool";
import { type ITextHttpClient } from "./http/index.js";
import { type ILogger } from "./logger.js";
import { type PopularWordFetcher } from "./popular-word-fetcher.js";

export class CacheInitializer {
  constructor(
    private readonly popularWordFetcher: PopularWordFetcher,
    private readonly client: ITextHttpClient,
    private readonly logger: ILogger,
    private readonly domain: string,
    private readonly concurrency: number
  ) {}

  public async initialize(offset = 0): Promise<void> {
    const words = await this.popularWordFetcher.fetch();

    for await (const index of asyncPool(
      this.concurrency,
      [...words.entries()].filter(([index]) => index > offset),
      async ([index, word]) => {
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
