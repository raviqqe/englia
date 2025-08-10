import type { SavedWord } from "@dictionary/domain";
import { array, object, parse, pipe, string, transform } from "valibot";
import type { SearchHistoryRepository } from "./search-history-repository.js";

const key = "search-history-v3";

const wordSchema = object({
  time: pipe(
    string(),
    transform((date) => new Date(date)),
  ),
  word: string(),
});

export class LocalSearchHistoryRepository implements SearchHistoryRepository {
  private readonly limit: number;

  public constructor(limit: number) {
    this.limit = limit;
  }

  public async *list(): AsyncIterable<SavedWord[]> {
    yield this.getWords();
  }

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

  public async delete(): Promise<void> {
    localStorage.removeItem(key);
  }

  private getWords(): SavedWord[] {
    const string = localStorage.getItem(key);

    return string ? parse(array(wordSchema), JSON.parse(string)) : [];
  }
}
