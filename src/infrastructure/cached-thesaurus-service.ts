import { type SynonymCache } from "./synonym-cache.js";
import { type ThesaurusService } from "./thesaurus-service.js";
import { type Synonym } from "@/domain.js";

export class CachedThesaurusService implements ThesaurusService {
  constructor(
    private readonly service: ThesaurusService,
    private readonly cache: SynonymCache
  ) {}

  public list(word: string): AsyncIterable<Synonym> {
    return this.cache.getOrSet(word, () => this.service.list(word));
  }
}
