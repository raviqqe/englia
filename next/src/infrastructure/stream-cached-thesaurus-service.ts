import { areThesaurusWordsValid, type ThesaurusWord } from "@dictionary/domain";
import { type ThesaurusService } from "./thesaurus-service.js";
import { type ThesaurusWordStreamCache } from "./thesaurus-word-stream-cache.js";

export class StreamCachedThesaurusService implements ThesaurusService {
  constructor(
    private readonly service: ThesaurusService,
    private readonly cache: ThesaurusWordStreamCache,
  ) {}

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
