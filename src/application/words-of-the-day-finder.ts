import { getToday } from "@/domain/time";
import { Cache } from "@/infrastructure";
import { WordsOfTheDayFetcher } from "@/infrastructure/words-of-the-day-fetcher";

export class WordsOfTheDayFinder {
  constructor(
    private readonly service: WordsOfTheDayFetcher,
    private readonly cache: Cache<string[]>
  ) {}

  public find(): Promise<string[]> {
    const today = this.getKey(getToday());
    const yesterday = this.getKey(getYesterday());

    const value = this.cache.get(key);

    if (value) {
      return value;
    }

    this.service.fetch();
  }

  private getKey(date: Date): string {
    return date.toISOString();
  }
}
