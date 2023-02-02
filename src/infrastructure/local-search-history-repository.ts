import localforage from "localforage";
import { ISearchHistoryRepository } from "./search-history-repository";

const key = "search-history";

export class LocalSearchHistoryRepository implements ISearchHistoryRepository {
  public async *list(): AsyncIterator<string[], void> {
    yield this.getWords();
  }

  public async create(word: string): Promise<void> {
    await localforage.setItem(key, [...(await this.getWords()), word]);
  }

  private async getWords(): Promise<string[]> {
    return (await localforage.getItem<string[]>(key)) ?? [];
  }
}
