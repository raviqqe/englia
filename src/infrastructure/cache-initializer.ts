import asyncPool from "tiny-async-pool";
import { type FrequentWordLister } from "./frequent-word-lister.js";
import { type HttpClient } from "./http/http-client.js";
import { type Logger } from "./logger.js";

interface Options {
  offset?: number;
  limit?: number;
}

export class CacheInitializer {
  constructor(
    private readonly frequentWordLister: FrequentWordLister,
    private readonly client: HttpClient,
    private readonly logger: Logger,
    private readonly domain: string,
    private readonly concurrency: number,
  ) {}

  public async initialize(options: Options = {}): Promise<void> {
    const { offset, limit } = { offset: 0, limit: Infinity, ...options };
    const words = await this.frequentWordLister.list();

    for await (const { index, message } of asyncPool(
      this.concurrency,
      [...words.entries()].filter(
        ([index]) => offset <= index && index < offset + limit,
      ),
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
