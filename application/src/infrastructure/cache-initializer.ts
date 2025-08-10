import type { HttpClient } from "@dictionary/http";
import { map, range, uniqueBy } from "@raviqqe/loscore";
import asyncPool from "tiny-async-pool";
import type { FrequentWordLister } from "./frequent-word-lister.js";
import type { Logger } from "./logger.js";

interface Options {
  limit?: number;
  offset?: number;
}

export class CacheInitializer {
  private readonly frequentWordLister: FrequentWordLister;
  private readonly client: HttpClient;
  private readonly logger: Logger;
  private readonly domain: string;
  private readonly concurrency: number;

  public constructor(
    frequentWordLister: FrequentWordLister,
    client: HttpClient,
    logger: Logger,
    domain: string,
    concurrency: number,
  ) {
    this.frequentWordLister = frequentWordLister;
    this.client = client;
    this.logger = logger;
    this.domain = domain;
    this.concurrency = concurrency;
  }

  public async initialize(options: Options = {}): Promise<void> {
    const { limit, offset } = {
      limit: Number.POSITIVE_INFINITY,
      offset: 0,
      ...options,
    };
    const words = await this.frequentWordLister.list();

    for await (const { error, index, word } of asyncPool(
      this.concurrency,
      [
        ...uniqueBy(
          [...words.entries()]
            .slice(offset)
            .slice(0, limit)
            .flatMap(([index, word]) => [
              ...map(
                range(0, word.length),
                (characterIndex): [number, string] => [
                  index,
                  word.slice(0, characterIndex + 1),
                ],
              ),
            ]),
          ([, word]) => word,
        ),
      ],
      async ([index, word]) => {
        let error = null;

        try {
          await this.client.fetch(this.createUrl(word));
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

  private createUrl(word: string): string {
    return `https://${this.domain}/definition/${word}`;
  }
}
