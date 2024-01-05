import { type ThesaurusService } from "./thesaurus-service.js";
import { type ThesaurusWordCache } from "./thesaurus-word-cache.js";
import { areThesaurusWordsValid, type ThesaurusWord } from "@/domain.js";

export class StreamCachedThesaurusService implements ThesaurusService {
  constructor(
    private readonly service: ThesaurusService,
    private readonly cache: ThesaurusWordCache,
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
