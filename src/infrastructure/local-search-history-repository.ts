import { take } from "lodash";
import { type SearchHistoryRepository } from "./search-history-repository.js";
import { type SavedWord } from "@/domain/saved-word.js";
import { IDBPDatabase, openDB } from "idb";

const key = "search-history-v2";

export class LocalSearchHistoryRepository implements SearchHistoryRepository {
  private readonly db: Promise<IDBPDatabase<SavedWord[]>>;

  constructor(private readonly limit: number) {
    this.db = openDB("search-history");
  }

  // eslint-disable-next-line @typescript-eslint/require-await
  public async *list(): AsyncIterable<SavedWord[]> {
    yield this.getWords();
  }

  public async create(word: string): Promise<void> {
    const db = await this.db;

    await db.put(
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
    const db = await this.db;

    await db.put("foo", key);
  }

  private async getWords(): Promise<SavedWord[]> {
    const db = await this.db;

    return (await db.get("foo", key)) ?? [];
  }
}
