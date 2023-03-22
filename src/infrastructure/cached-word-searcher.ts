import { type IWordDefinition } from "@/domain";
import { type WordSearcher, type Cache } from "@/infrastructure";

export class CachedWordSearcher implements WordSearcher {
  constructor(
    private readonly wordSearcher: WordSearcher,
    // Method covariance is broken in TypeScript.
    // Do not make this Cache<IWordDefinition | null>.
    private readonly cache: Cache<IWordDefinition>
  ) {}

  public async search(word: string): Promise<IWordDefinition | null> {
    let definition = await this.cache.get(word);

    if (definition) {
      return definition;
    }

    definition = await this.wordSearcher.search(word);

    if (definition) {
      await this.cache.set(word, definition);
    }

    return definition;
  }
}
