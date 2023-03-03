import { type IWordDefinition } from "@/domain/index.js";
import { type IWordSearcher, type ICache } from "@/infrastructure/index.js";

export class CachedWordSearcher implements IWordSearcher {
  constructor(
    private readonly wordSearcher: IWordSearcher,
    private readonly cache: ICache<IWordDefinition>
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
