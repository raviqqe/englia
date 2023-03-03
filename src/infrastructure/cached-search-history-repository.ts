import { type ISearchHistoryRepository } from "./search-history-repository.js";
import { type ISavedWord } from "@/domain/saved-word.js";

export class CachedSearchHistoryRepository implements ISearchHistoryRepository {
  private words: ISavedWord[] = [];

  constructor(private readonly repository: ISearchHistoryRepository) {}

  public async *list(): AsyncIterable<ISavedWord[]> {
    for await (const words of this.listRaw()) {
      if (words.length) {
        yield words;
      }
    }
  }

  public async create(word: string): Promise<void> {
    this.words = [
      { time: new Date(), word },
      ...this.words.filter((saved) => saved.word !== word),
    ];

    await this.repository.create(word);
  }

  public async delete(): Promise<void> {
    this.words = [];

    await this.repository.delete();
  }

  private async *listRaw(): AsyncIterable<ISavedWord[]> {
    yield this.words;

    const length = this.words.length;
    this.words = [];

    for await (const words of this.repository.list()) {
      // Cache words first.
      this.words.push(...words);
      yield words.slice(Math.max(length - this.words.length + words.length, 0));
    }
  }
}
