import { type SynonymCache } from "./synonym-cache.js";
import { type SynonymService } from "./synonym-service.js";
import { areSynonymsValid, type Synonym } from "@/domain.js";

export class CachedSynonymService implements SynonymService {
  constructor(
    private readonly service: SynonymService,
    private readonly cache: SynonymCache,
  ) {}

  public async *list(word: string): AsyncIterable<Synonym> {
    const synonyms = [];

    for await (const synonym of this.cache.getOrSet(word, () =>
      this.service.list(word),
    )) {
      synonyms.push(synonym);
      yield synonym;
    }

    if (!areSynonymsValid(word, synonyms)) {
      await this.cache.delete(word);
    }
  }
}
