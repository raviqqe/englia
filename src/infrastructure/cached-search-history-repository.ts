import { flatSlice, filter } from "@raviqqe/hidash/promise";
import { type CachedRepository } from "./cached-repository.js";
import { type SearchHistoryRepository } from "./search-history-repository.js";
import { type SavedWord } from "@/domain/saved-word.js";

export class CachedSearchHistoryRepository
  implements SearchHistoryRepository, CachedRepository
{
  private words: SavedWord[] = [];

  constructor(private readonly repository: SearchHistoryRepository) {}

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
      Infinity,
    )) {
      this.words.push(...words);
      yield words;
    }
  }
}
