import { getToday, getYesterday } from "@/domain/time";
import { Cache, ErrorReporter } from "@/infrastructure";
import { WordsOfTheDayService } from "@/infrastructure/words-of-the-day-service";

export class WordsOfTheDayFinder {
  constructor(
    private readonly service: WordsOfTheDayService,
    private readonly cache: Cache<string[]>,
    private readonly errorReporter: ErrorReporter
  ) {}

  public async find(): Promise<string[]> {
    const today = this.getKey(getToday());
    let value = await this.cache.get(today);

    if (value) {
      return value;
    }

    void this.updateCache();

    const yesterday = this.getKey(getYesterday());
    value = await this.cache.get(yesterday);

    if (value) {
      return value;
    }

    return this.service.fetch();
  }

  private async updateCache(): Promise<void> {
    try {
      await this.cache.set(this.getKey(getToday()), await this.service.fetch());
    } catch (error) {
      await this.errorReporter.report(error);
    }
  }

  private getKey(date: Date): string {
    return date.toISOString();
  }
}
