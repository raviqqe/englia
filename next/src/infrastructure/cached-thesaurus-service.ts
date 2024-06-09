import { type IterableCache } from "./iterable-cache.js";
import { type ThesaurusService } from "./thesaurus-service.js";
import { areThesaurusWordsValid, type ThesaurusWord } from "@dictionary/domain";

export class CachedThesaurusService implements ThesaurusService {
  constructor(
    private readonly service: ThesaurusService,
    private readonly cache: IterableCache<ThesaurusWord>,
  ) {}

  public async *list(word: string): AsyncIterable<ThesaurusWord> {
    yield* this.cache.getOrSet(
      word,
      () => this.service.list(word),
      (words) => areThesaurusWordsValid(word, words),
    );
  }
}
