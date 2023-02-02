import localforage from "localforage";
import { take } from "lodash";
import { ISearchHistoryRepository } from "./search-history-repository";
import configuration from "@/configuration.json";

const key = "search-history";

export class LocalSearchHistoryRepository implements ISearchHistoryRepository {
  // eslint-disable-next-line @typescript-eslint/require-await
  public async *list(): AsyncIterator<string[], void> {
    yield this.getWords();
  }

  public async create(word: string): Promise<void> {
    await localforage.setItem(
      key,
      take(
        [word, ...(await this.getWords()).filter((other) => other !== word)],
        configuration.localSearchHistoryLimit
      )
    );
  }

  public async delete(): Promise<void> {
    await localforage.removeItem(key);
  }

  private async getWords(): Promise<string[]> {
    return (await localforage.getItem<string[]>(key)) ?? [];
  }
}
