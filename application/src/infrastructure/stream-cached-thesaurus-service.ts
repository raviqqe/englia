import { areThesaurusWordsValid, type ThesaurusWord } from "@dictionary/domain";
import type { ThesaurusService } from "./thesaurus-service.js";
import type { ThesaurusWordStreamCache } from "./thesaurus-word-stream-cache.js";

export class StreamCachedThesaurusService implements ThesaurusService {
  private readonly service: ThesaurusService;
  private readonly cache: ThesaurusWordStreamCache;

  public constructor(
    service: ThesaurusService,
    cache: ThesaurusWordStreamCache,
  ) {
    this.service = service;
    this.cache = cache;
  }

  public async *list(word: string): AsyncIterable<ThesaurusWord> {
    const synonyms = [];

    for await (const synonym of this.cache.getOrSet(word, () =>
      this.service.list(word),
    )) {
      synonyms.push(synonym);
      yield synonym;
    }

    if (!areThesaurusWordsValid(word, synonyms)) {
      await this.cache.delete(word);
    }
  }
}
