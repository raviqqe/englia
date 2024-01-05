import { type ThesaurusWordLister } from "./thesaurus-word-lister.js";
import { areThesaurusWordsValid, type ThesaurusWord } from "@/domain.js";
import { type IterableCache } from "@/infrastructure/iterable-cache.js";

export class CachedThesaurusWordLister {
  constructor(
    private readonly lister: ThesaurusWordLister,
    private readonly cache: IterableCache<ThesaurusWord>,
  ) {}

  public async *list(word: string): AsyncIterable<ThesaurusWord> {
    yield* this.cache.getOrSet(
      word,
      () => this.lister.list(word),
      (words) => areThesaurusWordsValid(word, words),
    );
  }
}
