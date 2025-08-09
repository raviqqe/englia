import {
  deserializeThesaurusWords,
  serializeThesaurusWords,
  type ThesaurusWord,
} from "@dictionary/domain";
import type { DeletableCache } from "./deletable-cache.js";
import type { StreamCache } from "./stream-cache.js";

export class ThesaurusWordStreamCache implements DeletableCache {
  private readonly cache: DeletableCache & StreamCache;

  constructor(cache: DeletableCache & StreamCache) {
    this.cache = cache;
  }

  public async *getOrSet(
    word: string,
    getValue: () => AsyncIterable<ThesaurusWord>,
  ): AsyncIterable<ThesaurusWord> {
    yield* deserializeThesaurusWords(
      await this.cache.getOrSet(
        word,
        // eslint-disable-next-line @typescript-eslint/require-await
        async () => serializeThesaurusWords(getValue()),
      ),
    );
  }

  public async delete(key: string): Promise<void> {
    await this.cache.delete(key);
  }
}
