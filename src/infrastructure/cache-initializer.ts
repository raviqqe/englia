import asyncPool from "tiny-async-pool";
import { type FrequentWordLister } from "./frequent-word-lister.js";
import { type HttpClient } from "./http/http-client.js";
import { type Logger } from "./logger.js";
import { range } from "@raviqqe/loscore";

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
    const { offset, limit } = { limit: Infinity, offset: 0, ...options };
    const words = await this.frequentWordLister.list();

    for await (const { error, index, word } of asyncPool(
      this.concurrency,
      [...words.entries()].slice(offset).slice(0, limit),
      async ([index, word]) => {
        let error = null;

        try {
          await this.initializeWord(word);
        } catch (newError) {
          error = newError;
        }

        return { error, index, word };
      },
    )) {
      this.logger.log(index, "/", words.length, "\t", word);

      if (error) {
        this.logger.log(error);
      }
    }
  }

  private async initializeWord(word: string): Promise<void> {
    for (const index of range(0, word.length)) {
      await this.client.fetch(this.createUrl(word.slice(0, index + 1)));
    }
  }

  private createUrl(word: string): string {
    return `https://${this.domain}/definition/${word}`;
  }
}
