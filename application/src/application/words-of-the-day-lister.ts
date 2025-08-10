import * as domain from "@dictionary/domain";
import type { WordsOfTheDayService } from "~/infrastructure/words-of-the-day-service.js";
import type { Cache, ErrorReporter } from "~/infrastructure.js";

// TODO Use a singleton cache.
export class WordsOfTheDayLister {
  private readonly service: WordsOfTheDayService;
  private readonly cache: Cache<string[]>;
  private readonly errorReporter: ErrorReporter;

  public constructor(
    service: WordsOfTheDayService,
    cache: Cache<string[]>,
    errorReporter: ErrorReporter,
  ) {
    this.service = service;
    this.cache = cache;
    this.errorReporter = errorReporter;
  }

  public async list(): Promise<string[]> {
    const today = this.getKey(domain.today());
    const value = await this.cache.get(today);

    if (value) {
      return value;
    }

    void this.updateCache();

    return (
      (await this.cache.get(this.getKey(domain.yesterday()))) ??
      this.service.fetch()
    );
  }

  private async updateCache(): Promise<void> {
    try {
      await this.cache.set(
        this.getKey(domain.today()),
        await this.service.fetch(),
      );
    } catch (error) {
      await this.errorReporter.report(error);
    }
  }

  private getKey(date: Date): string {
    return date.toISOString();
  }
}
