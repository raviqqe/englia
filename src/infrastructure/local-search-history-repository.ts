import { take } from "lodash";
import { type SearchHistoryRepository } from "./search-history-repository.js";
import { type SavedWord } from "@/domain/saved-word.js";
// spell-checker: disable-next-line
import { IDBPDatabase, openDB } from "idb";

const databaseName = "englia";
const storeName = "search-history";
const key = "default";

export class LocalSearchHistoryRepository implements SearchHistoryRepository {
  // spell-checker: disable-next-line
  private readonly db: Promise<IDBPDatabase<SavedWord[]>>;

  constructor(private readonly limit: number) {
    this.db = (async () => {
      const db = await openDB<SavedWord[]>(databaseName);

      if (!db.objectStoreNames.contains(storeName)) {
        db.createObjectStore(storeName);
      }

      return db;
    })();
  }

  // eslint-disable-next-line @typescript-eslint/require-await
  public async *list(): AsyncIterable<SavedWord[]> {
    yield this.getWords();
  }

  public async create(word: string): Promise<void> {
    const db = await this.db;

    await db.put(
      storeName,
      take(
        [
          { time: new Date(), word },
          ...(await this.getWords()).filter((saved) => saved.word !== word),
        ],
        this.limit,
      ),
      key,
    );
  }

  public async delete(): Promise<void> {
    const db = await this.db;

    await db.put(storeName, key);
  }

  private async getWords(): Promise<SavedWord[]> {
    const db = await this.db;

    return (await db.get(storeName, key)) ?? [];
  }
}
