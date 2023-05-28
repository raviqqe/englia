import { type WordDefinition } from "@/domain.js";
import { type DictionaryService, type Cache } from "@/infrastructure.js";

export class CachedDictionaryService implements DictionaryService {
  constructor(
    private readonly dictionaryService: DictionaryService,
    // Method covariance is broken in TypeScript.
    // Do not make this Cache<WordDefinition | null>.
    private readonly cache: Cache<WordDefinition>
  ) {}

  public async search(word: string): Promise<WordDefinition | null> {
    let definition = await this.cache.get(word);

    if (definition !== undefined) {
      return definition;
    }

    definition = await this.dictionaryService.search(word);

    if (definition) {
      await this.cache.set(word, definition);
    }

    return definition;
  }
}
