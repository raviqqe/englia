import { canonicalizeJson } from "@dictionary/domain";
import {
  toByteStream,
  toIterable,
  toStream,
  toStringStream,
} from "@raviqqe/loscore/async";
import { type DeletableCache } from "./deletable-cache.js";
import { type StreamCache } from "./stream-cache.js";
import { type ExampleOptions } from "~/application/example-lister.js";

export class ExampleCache implements DeletableCache {
  private readonly cache: DeletableCache & StreamCache;

  constructor(cache: DeletableCache & StreamCache) {
    this.cache = cache;
  }

  public async *getOrSet(
    word: string,
    options: ExampleOptions,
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

  public async delete(
    word: string,
    options: ExampleOptions = {},
  ): Promise<void> {
    await this.cache.delete(this.createKey(word, options));
  }

  private createKey(word: string, options: ExampleOptions): string {
    return new URLSearchParams(
      canonicalizeJson({ word, ...options }),
    ).toString();
  }
}
