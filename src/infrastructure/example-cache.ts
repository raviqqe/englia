import {
  bytesToStrings,
  iterable,
  stream,
  stringsToBytes,
} from "@raviqqe/hidash";
import { type ExampleGenerationOptions } from "./example-generation-service";
import { type StreamCache } from "./stream-cache";
import { formatJson } from "@/domain/utilities/server";

export class ExampleCache {
  constructor(private readonly streamCache: StreamCache) {}

  public async *getOrSet(
    word: string,
    options: ExampleGenerationOptions,
    getValue: () => AsyncIterable<string>
  ): AsyncIterable<string> {
    for await (const value of iterable(
      bytesToStrings(
        await this.streamCache.getOrSet(
          this.createKey(word, options),
          // eslint-disable-next-line @typescript-eslint/require-await
          async () => stringsToBytes(stream(getValue()))
        )
      )
    )) {
      yield value;
    }
  }

  private createKey(word: string, options: ExampleGenerationOptions): string {
    return new URLSearchParams(formatJson({ word, ...options })).toString();
  }
}
