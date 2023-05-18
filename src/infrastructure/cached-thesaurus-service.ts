import { type SynonymCache } from "./synonym-cache.js";
import { type ThesaurusService } from "./thesaurus-service.js";
import { type Synonym } from "@/domain.js";

export class CachedThesaurusService implements ThesaurusService {
  constructor(
    private readonly service: ThesaurusService,
    private readonly cache: SynonymCache
  ) {}

  public async *list(word: string): AsyncIterable<Synonym> {
    for await (const synonym of this.cache.getOrSet(word, () =>
      this.service.list(word)
    )) {
      yield synonym;
    }
  }
}
