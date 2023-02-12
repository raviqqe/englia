import { ISearchHistoryRepository } from "./search-history-repository";
import { ISavedWord } from "@/domain/saved-word";
import { sleep } from "@/domain";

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
    // This is to yield before the first cached batch as a workaround for a bug
    // in react-infinite-scroll-hook.
    await sleep(1);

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
