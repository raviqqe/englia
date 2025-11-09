import { type WordDefinition, getDescriptions } from "@dictionary/domain";
import type {
  Cache,
  DictionaryService,
  DeletableCache,
} from "~/infrastructure.js";

export class CachedDictionaryService implements DictionaryService {
  private readonly dictionaryService: DictionaryService;
  private readonly cache: Cache<WordDefinition | null> & DeletableCache;
  private readonly invalidPatterns: string[];

  public constructor(
    dictionaryService: DictionaryService,
    cache: Cache<WordDefinition | null> & DeletableCache,
    invalidPatterns: string[],
  ) {
    this.dictionaryService = dictionaryService;
    this.cache = cache;
    this.invalidPatterns = invalidPatterns;
  }

  public async search(word: string): Promise<WordDefinition | null> {
    const definition = await this.cache.getOrSet(word, () =>
      this.dictionaryService.search(word),
    );

    if (
      definition &&
      getDescriptions(definition).some((description) =>
        this.invalidPatterns.some((pattern) => description.includes(pattern)),
      )
    ) {
      await this.cache.delete(word);
    }

    return definition;
  }
}
