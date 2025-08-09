import type { SavedWord } from "@dictionary/domain";
import type { SearchHistoryRepository } from "./search-history-repository.js";

const key = "search-history-v3";

export class LocalSearchHistoryRepository implements SearchHistoryRepository {
  private readonly limit: number;

  constructor(limit: number) {
    this.limit = limit;
  }

  // eslint-disable-next-line @typescript-eslint/require-await
  public async *list(): AsyncIterable<SavedWord[]> {
    yield this.getWords();
  }

  // eslint-disable-next-line @typescript-eslint/require-await
  public async create(word: string): Promise<void> {
    localStorage.setItem(
      key,
      JSON.stringify(
        [
          { time: new Date(), word },
          ...this.getWords().filter((saved) => saved.word !== word),
        ].slice(0, this.limit),
      ),
    );
  }

  // eslint-disable-next-line @typescript-eslint/require-await
  public async delete(): Promise<void> {
    localStorage.removeItem(key);
  }

  private getWords(): SavedWord[] {
    const string = localStorage.getItem(key);

    return string ? (JSON.parse(string) as SavedWord[]) : [];
  }
}
