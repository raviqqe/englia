import { getToday, getYesterday } from "@/domain/time";
import { Cache } from "@/infrastructure";
import { WordsOfTheDayFetcher } from "@/infrastructure/words-of-the-day-fetcher";

export class WordsOfTheDayFinder {
  constructor(
    private readonly service: WordsOfTheDayFetcher,
    private readonly cache: Cache<string[]>
  ) {}

  public async find(): Promise<string[]> {
    const today = this.getKey(getToday());
    const value = await this.cache.get(today);

    if (value) {
      return value;
    }

    const yesterday = this.getKey(getYesterday());

    this.service.fetch();
  }

  private getKey(date: Date): string {
    return date.toISOString();
  }
}
