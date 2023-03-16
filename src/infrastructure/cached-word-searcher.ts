import { type IWordDefinition } from "@/domain";
import { type IWordSearcher, type Cache } from "@/infrastructure";

export class CachedWordSearcher implements IWordSearcher {
  constructor(
    private readonly wordSearcher: IWordSearcher,
    private readonly cache: Cache<IWordDefinition | null>
  ) {}

  public async search(word: string): Promise<IWordDefinition | null> {
    return this.cache.getOrSet(word, () => this.wordSearcher.search(word));
  }
}
