import {
  toByteStream,
  toIterable,
  toStream,
  toStringStream,
} from "@raviqqe/hidash/stream.js";
import { type ExampleGenerationOptions } from "./example-generation-service.js";
import { type StreamCache } from "./stream-cache.js";
import { formatJson } from "@/domain/utilities/server.js";

export class ExampleCache {
  constructor(private readonly streamCache: StreamCache) {}

  public async *getOrSet(
    word: string,
    options: ExampleGenerationOptions,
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

  private createKey(word: string, options: ExampleGenerationOptions): string {
    return new URLSearchParams(formatJson({ word, ...options })).toString();
  }
}
