import { areThesaurusWordsValid, type ThesaurusWord } from "@dictionary/domain";
import type { IterableCache } from "./iterable-cache.js";
import type { ThesaurusService } from "./thesaurus-service.js";

export class CachedThesaurusService implements ThesaurusService {
  private readonly service: ThesaurusService;
  private readonly cache: IterableCache<ThesaurusWord>;

  public constructor(
    service: ThesaurusService,
    cache: IterableCache<ThesaurusWord>,
  ) {
    this.service = service;
    this.cache = cache;
  }

  public async *list(word: string): AsyncIterable<ThesaurusWord> {
    yield* this.cache.getOrSet(
      word,
      () => this.service.list(word),
      (words) => areThesaurusWordsValid(word, words),
    );
  }
}
