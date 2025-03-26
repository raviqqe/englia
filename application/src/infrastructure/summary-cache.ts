import { canonicalizeJson } from "@dictionary/domain";
import {
  toByteStream,
  toIterable,
  toStream,
  toStringStream,
} from "@raviqqe/loscore/async";
import { type DeletableCache } from "./deletable-cache.js";
import { type StreamCache } from "./stream-cache.js";

export class SummaryCache implements DeletableCache {
  constructor(private readonly cache: DeletableCache & StreamCache) {}

  public async *getOrSet(
    word: string,
    languageCode: string,
    getValue: () => AsyncIterable<string>,
  ): AsyncIterable<string> {
    yield* toIterable(
      toStringStream(
        await this.cache.getOrSet(
          this.createKey(word, languageCode),
          // eslint-disable-next-line @typescript-eslint/require-await
          async () => toByteStream(toStream(getValue())),
        ),
      ),
    );
  }

  public async delete(word: string, languageCode: string): Promise<void> {
    await this.cache.delete(this.createKey(word, languageCode));
  }

  private createKey(word: string, languageCode: string): string {
    return new URLSearchParams(
      canonicalizeJson({ word, languageCode }),
    ).toString();
  }
}
