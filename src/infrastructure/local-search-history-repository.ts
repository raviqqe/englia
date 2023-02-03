import localforage from "localforage";
import { take } from "lodash";
import { ISearchHistoryRepository } from "./search-history-repository";
import configuration from "@/configuration.json";
import { ISavedWord } from "@/domain/saved-word";

const key = "search-history-v2";

export class LocalSearchHistoryRepository implements ISearchHistoryRepository {
  // eslint-disable-next-line @typescript-eslint/require-await
  public async *list(): AsyncIterator<ISavedWord[], void> {
    yield this.getWords();
  }

  public async create(word: string): Promise<void> {
    await localforage.setItem(
      key,
      take(
        [
          { word, time: new Date() },
          ...(await this.getWords()).filter((saved) => saved.word !== word),
        ],
        configuration.localSearchHistoryLimit
      )
    );
  }

  public async delete(): Promise<void> {
    await localforage.removeItem(key);
  }

  private async getWords(): Promise<ISavedWord[]> {
    return (await localforage.getItem<ISavedWord[]>(key)) ?? [];
  }
}
