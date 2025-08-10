import type { WordDefinition } from "@dictionary/domain";
import type { Cache, DictionaryService } from "~/infrastructure.js";

export class CachedDictionaryService implements DictionaryService {
  private readonly dictionaryService: DictionaryService;
  private readonly cache: Cache<WordDefinition | null>;

  public constructor(
    dictionaryService: DictionaryService,
    cache: Cache<WordDefinition | null>,
  ) {
    this.dictionaryService = dictionaryService;
    this.cache = cache;
  }

  public async search(word: string): Promise<WordDefinition | null> {
    return this.cache.getOrSet(word, () => this.dictionaryService.search(word));
  }
}
