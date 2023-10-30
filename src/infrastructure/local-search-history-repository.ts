import { take } from "lodash";
import { type SearchHistoryRepository } from "./search-history-repository.js";
import { type SavedWord } from "@/domain/saved-word.js";

const key = "search-history-v2";

export class LocalSearchHistoryRepository implements SearchHistoryRepository {
  private readonly db: IDBOpenDBRequest;

  constructor(private readonly limit: number) {
    this.db = await window.indexedDB.open("search-history");
  }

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
        this.limit,
      ),
    );
  }

  public async delete(): Promise<void> {
    await localforage.removeItem(key);
  }

  private async getWords(): Promise<SavedWord[]> {
    return (await localforage.getItem<SavedWord[]>(key)) ?? [];
  }
}
