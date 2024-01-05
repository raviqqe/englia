import { Cache } from "@/infrastructure/cache.js";
import { ThesaurusWordLister } from "./thesaurus-word-lister.js";
import { type ThesaurusWord } from "@/domain.js";

export class CachedThesaurusWordLister {
  constructor(
    private readonly lister: ThesaurusWordLister,
    private readonly cache: Cache<ThesaurusWord[]>,
  ) {}

  public async *list(word: string): AsyncIterable<ThesaurusWord> {
    const cachedWords = await this.cache.get(word);

    if (cachedWords) {
      yield* cachedWords;
      return;
    }

    const words = [];

    for await (const synonym of this.lister.list(word)) {
      words.push(synonym);
      yield synonym;
    }

    await this.cache.set(word, words);
  }
}
