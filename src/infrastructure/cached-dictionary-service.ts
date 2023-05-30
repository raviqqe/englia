import { normalizeText, type WordDefinition } from "@/domain.js";
import { type DictionaryService, type Cache } from "@/infrastructure.js";

export class CachedDictionaryService implements DictionaryService {
  constructor(
    private readonly dictionaryService: DictionaryService,
    // Method covariance is broken in TypeScript.
    // Do not make this Cache<WordDefinition | null>.
    private readonly cache: Cache<{ definition: WordDefinition | null }>
  ) {}

  public async search(word: string): Promise<WordDefinition | null> {
    word = normalizeText(word);

    if (!word) {
      return null;
    }

    return (
      await this.cache.getOrSet(word, async () => ({
        definition: await this.dictionaryService.search(word),
      }))
    ).definition;
  }
}
