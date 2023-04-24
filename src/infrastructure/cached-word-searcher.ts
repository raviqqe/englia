import { type WordDefinition } from "@/domain.js";
import { type WordSearcher, type Cache } from "@/infrastructure.js";

export class CachedWordSearcher implements WordSearcher {
  constructor(
    private readonly wordSearcher: WordSearcher,
    // Method covariance is broken in TypeScript.
    // Do not make this Cache<WordDefinition | null>.
    private readonly cache: Cache<WordDefinition>
  ) {}

  public async search(word: string): Promise<WordDefinition | null> {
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
