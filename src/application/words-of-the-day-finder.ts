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
    let value = await this.cache.get(today);

    if (value) {
      return value;
    }

    const yesterday = this.getKey(getYesterday());
    value = await this.cache.get(yesterday);

    if (value) {
      void (async () => this.cache.set(today, await this.service.fetch()))();

      return value;
    }

    const words = await this.service.fetch();

    void this.cache.set(today, words);

    return words;
  }

  private getKey(date: Date): string {
    return date.toISOString();
  }
}
