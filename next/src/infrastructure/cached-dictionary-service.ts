import { type WordDefinition } from "@dictionary/domain";
import { type DictionaryService, type Cache } from "@/infrastructure.js";

export class CachedDictionaryService implements DictionaryService {
  constructor(
    private readonly dictionaryService: DictionaryService,
    private readonly cache: Cache<WordDefinition | null>,
  ) {}

  public async search(word: string): Promise<WordDefinition | null> {
    return this.cache.getOrSet(word, () => this.dictionaryService.search(word));
  }
}
