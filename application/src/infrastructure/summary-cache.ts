import { canonicalizeJson, type SummaryOptions } from "@dictionary/domain";
import { toStream } from "@raviqqe/loscore/async";
import { mapValues } from "es-toolkit";
import type { DeletableCache } from "./deletable-cache.js";
import type { StreamCache } from "./stream-cache.js";

export class SummaryCache implements DeletableCache {
  private readonly cache: DeletableCache & StreamCache;

  public constructor(cache: DeletableCache & StreamCache) {
    this.cache = cache;
  }

  public async *getOrSet(
    word: string,
    options: SummaryOptions,
    getValue: () => AsyncIterable<string>,
  ): AsyncIterable<string> {
    yield* (
      await this.cache.getOrSet(
        this.createKey(word, options),

        async () => toStream(getValue()).pipeThrough(new TextEncoderStream()),
      )
    ).pipeThrough(new TextDecoderStream());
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
