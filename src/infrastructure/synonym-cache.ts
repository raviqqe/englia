import { map } from "@raviqqe/hidash/promise.js";
import {
  toByteStream,
  toIterable,
  toStream,
  toStringStream,
} from "@raviqqe/hidash/stream.js";
import { type StreamCache } from "./stream-cache.js";
import { type Synonym, validateSynonym } from "@/domain.js";

export class SynonymCache {
  constructor(private readonly streamCache: StreamCache) {}

  public async *getOrSet(
    word: string,
    getValue: () => AsyncIterable<Synonym>
  ): AsyncIterable<Synonym> {
    for await (const value of toIterable(
      toStringStream(
        await this.streamCache.getOrSet(
          encodeURIComponent(word),
          // eslint-disable-next-line @typescript-eslint/require-await
          async () => toByteStream(toStream(map(getValue(), JSON.stringify)))
        )
      )
    )) {
      yield validateSynonym(JSON.parse(value));
    }
  }
}
