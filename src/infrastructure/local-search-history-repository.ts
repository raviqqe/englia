import { take } from "lodash";
import { type SearchHistoryRepository } from "./search-history-repository.js";
import { type SavedWord } from "@/domain/saved-word.js";

const key = "search-history-v3";

export class LocalSearchHistoryRepository implements SearchHistoryRepository {
  constructor(private readonly limit: number) {}

  // eslint-disable-next-line @typescript-eslint/require-await
  public async *list(): AsyncIterable<SavedWord[]> {
    yield this.getWords();
  }

  // eslint-disable-next-line @typescript-eslint/require-await
  public async create(word: string): Promise<void> {
    localStorage.setItem(
      key,
      JSON.stringify(
        take(
          [
            { time: new Date(), word },
            ...this.getWords().filter((saved) => saved.word !== word),
          ],
          this.limit,
        ),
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
