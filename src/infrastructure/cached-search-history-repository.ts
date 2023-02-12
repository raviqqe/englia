import { ISearchHistoryRepository } from "./search-history-repository";
import { ISavedWord } from "@/domain/saved-word";

export class CachedSearchHistoryRepository implements ISearchHistoryRepository {
  private words: ISavedWord[] = [];

  constructor(private readonly repository: ISearchHistoryRepository) {}

  public async *list(): AsyncIterable<ISavedWord[]> {
    if (this.words.length) {
      yield this.words;
    }

    const length = this.words.length;
    this.words = [];

    for await (let allWords of this.repository.list()) {
      const words = allWords.slice(Math.max(length - this.words.length, 0));
      this.words.push(...allWords);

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
}
