import asyncPool from "tiny-async-pool";
import { type FrequentWordLister } from "./frequent-word-lister.js";
import { type TextHttpClient } from "./http/text-http-client.js";
import { type Logger } from "./logger.js";

export class CacheInitializer {
  constructor(
    private readonly frequentWordLister: FrequentWordLister,
    private readonly client: TextHttpClient,
    private readonly logger: Logger,
    private readonly domain: string,
    private readonly concurrency: number,
  ) {}

  public async initialize(offset = 0): Promise<void> {
    const words = await this.frequentWordLister.list();

    for await (const { index, message } of asyncPool(
      this.concurrency,
      [...words.entries()].filter(([index]) => index > offset),
      async ([index, word]) => {
        let message = null;

        try {
          await this.client.get(this.createUrl(word));
        } catch (error) {
          message = (error as Error).message;
        }

        return { index, message };
      },
    )) {
      this.logger.log({ index, message, total: words.length });
    }
  }

  private createUrl(word: string): string {
    return `https://${this.domain}/definition/${word}`;
  }
}
