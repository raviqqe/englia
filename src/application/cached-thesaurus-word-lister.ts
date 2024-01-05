import { IterableCache } from "@/infrastructure/iterable-cache.js";
import { ThesaurusWordLister } from "./thesaurus-word-lister.js";
import { areThesaurusWordsValid, type ThesaurusWord } from "@/domain.js";

export class CachedThesaurusWordLister {
  constructor(
    private readonly lister: ThesaurusWordLister,
    private readonly cache: IterableCache<ThesaurusWord>,
  ) {}

  public async *list(word: string): AsyncIterable<ThesaurusWord> {
    return this.cache.getOrSet(
      word,
      () => this.lister.list(word),
      (words) => areThesaurusWordsValid(word, words),
    );
  }
}
