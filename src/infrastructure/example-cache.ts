import {
  toByteStream,
  toIterable,
  toStream,
  toStringStream,
} from "@raviqqe/hidash/stream";
import { type StreamCache } from "./stream-cache.js";
import { type ExampleOptions } from "@/application/example-lister.js";
import { formatJson } from "@/domain/utility/server.js";

export class ExampleCache {
  constructor(private readonly streamCache: StreamCache) {}

  public async *getOrSet(
    word: string,
    options: ExampleOptions,
    getValue: () => AsyncIterable<string>
  ): AsyncIterable<string> {
    yield* toIterable(
      toStringStream(
        await this.streamCache.getOrSet(
          this.createKey(word, options),
          // eslint-disable-next-line @typescript-eslint/require-await
          async () => toByteStream(toStream(getValue()))
        )
      )
    );
  }

  private createKey(word: string, options: ExampleOptions): string {
    return new URLSearchParams(formatJson({ word, ...options })).toString();
  }
}
