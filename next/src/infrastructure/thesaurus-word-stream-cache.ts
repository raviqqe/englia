import { type DeletableCache } from "./deletable-cache.js";
import { type StreamCache } from "./stream-cache.js";
import {
  type ThesaurusWord,
  serializeThesaurusWords,
  deserializeThesaurusWords,
} from "@dictionary/domain";

export class ThesaurusWordStreamCache implements DeletableCache {
  constructor(private readonly cache: StreamCache & DeletableCache) {}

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
