import { map } from "@raviqqe/hidash/promise.js";
import {
  toByteStream,
  toIterable,
  toStream,
  toStringStream,
} from "@raviqqe/hidash/stream.js";
import { type StreamCache } from "./stream-cache";
import { type Synonym, validateSynonym } from "@/domain";
import { parseJsonLines } from "@/domain/json/json-lines";

export class SynonymCache {
  constructor(private readonly streamCache: StreamCache) {}

  public async *getOrSet(
    word: string,
    getValue: () => AsyncIterable<Synonym>
  ): AsyncIterable<Synonym> {
    return map(
      parseJsonLines(
        toIterable(
          toStringStream(
            await this.streamCache.getOrSet(
              encodeURIComponent(word),
              // eslint-disable-next-line @typescript-eslint/require-await
              async () =>
                toByteStream(
                  toStream(
                    map(getValue(), (synonym) => JSON.stringify(synonym) + "\n")
                  )
                )
            )
          )
        )
      ),
      validateSynonym
    );
  }
}
