import { canonicalizeJson, type SummaryOptions } from "@dictionary/domain";
import {
  toByteStream,
  toIterable,
  toStream,
  toStringStream,
} from "@raviqqe/loscore/async";
import { mapValues } from "es-toolkit";
import { type DeletableCache } from "./deletable-cache.js";
import { type StreamCache } from "./stream-cache.js";

export class SummaryCache implements DeletableCache {
  private readonly cache: DeletableCache & StreamCache;

  constructor(cache: DeletableCache & StreamCache) {
    this.cache = cache;
  }

  public async *getOrSet(
    word: string,
    options: SummaryOptions,
    getValue: () => AsyncIterable<string>,
  ): AsyncIterable<string> {
    yield* toIterable(
      toStringStream(
        await this.cache.getOrSet(
          this.createKey(word, options),
          // eslint-disable-next-line @typescript-eslint/require-await
          async () => toByteStream(toStream(getValue())),
        ),
      ),
    );
  }

  public async delete(word: string, options: SummaryOptions): Promise<void> {
    await this.cache.delete(this.createKey(word, options));
  }

  private createKey(word: string, options: SummaryOptions): string {
    return new URLSearchParams(
      mapValues(canonicalizeJson({ word, ...options }), String),
    ).toString();
  }
}
