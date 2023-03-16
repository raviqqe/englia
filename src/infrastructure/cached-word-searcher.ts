import { type IWordDefinition } from "@/domain";
import { type IWordSearcher, type Cache } from "@/infrastructure";

export class CachedWordSearcher implements IWordSearcher {
  constructor(
    private readonly wordSearcher: IWordSearcher,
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
