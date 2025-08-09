import type { SavedWord } from "@dictionary/domain";
import { filter, flatSlice } from "@raviqqe/loscore/async";
import type { CachedRepository } from "./cached-repository.js";
import type { SearchHistoryRepository } from "./search-history-repository.js";

export class CachedSearchHistoryRepository
  implements CachedRepository, SearchHistoryRepository
{
  private readonly repository: SearchHistoryRepository;
  private words: SavedWord[] = [];

  constructor(repository: SearchHistoryRepository) {
    this.repository = repository;
  }

  public list(): AsyncIterable<SavedWord[]> {
    return filter(this.listRaw(), (words) => words.length);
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

  // eslint-disable-next-line @typescript-eslint/require-await
  public async clearCache(): Promise<void> {
    this.words = [];
  }

  private async *listRaw(): AsyncIterable<SavedWord[]> {
    yield this.words;

    for await (const words of flatSlice(
      this.repository.list(),
      this.words.length,
      Number.POSITIVE_INFINITY,
    )) {
      this.words.push(...words);
      yield words;
    }
  }
}
