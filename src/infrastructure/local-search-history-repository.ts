import localforage from "localforage";
import { take } from "lodash-unified";
import { type SearchHistoryRepository } from "./search-history-repository";
import { type SavedWord } from "@/domain/saved-word";

const key = "search-history-v2";

export class LocalSearchHistoryRepository implements SearchHistoryRepository {
  constructor(private readonly searchHistoryLimit: number) {}

  // eslint-disable-next-line @typescript-eslint/require-await
  public async *list(): AsyncIterable<SavedWord[]> {
    yield this.getWords();
  }

  public async create(word: string): Promise<void> {
    await localforage.setItem(
      key,
      take(
        [
          { time: new Date(), word },
          ...(await this.getWords()).filter((saved) => saved.word !== word),
        ],
        this.searchHistoryLimit
      )
    );
  }

  public async delete(): Promise<void> {
    await localforage.removeItem(key);
  }

  private async getWords(): Promise<SavedWord[]> {
    return (await localforage.getItem<SavedWord[]>(key)) ?? [];
  }
}
