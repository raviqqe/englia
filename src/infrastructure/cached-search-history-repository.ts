import { asyncChunkSlice, asyncFilter } from "@raviqqe/hidash";
import { type ISearchHistoryRepository } from "./search-history-repository";
import { type ISavedWord } from "@/domain/saved-word";

export class CachedSearchHistoryRepository implements ISearchHistoryRepository {
  private words: ISavedWord[] = [];

  constructor(private readonly repository: ISearchHistoryRepository) {}

  public list(): AsyncIterable<ISavedWord[]> {
    return asyncFilter(this.listRaw(), (words) => !!words.length);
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

    for await (const words of asyncChunkSlice(
      this.repository.list(),
      this.words.length,
      Infinity
    )) {
      this.words.push(...words);
      yield words;
    }
  }
}
