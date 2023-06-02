import { type StreamCache } from "./stream-cache.js";
import {
  type Synonym,
  serializeSynonyms,
  deserializeSynonyms,
} from "@/domain.js";

export class SynonymCache implements ClearableCache {
  constructor(private readonly streamCache: StreamCache) {}

  public async *getOrSet(
    word: string,
    getValue: () => AsyncIterable<Synonym>
  ): AsyncIterable<Synonym> {
    yield* deserializeSynonyms(
      await this.streamCache.getOrSet(
        word,
        // eslint-disable-next-line @typescript-eslint/require-await
        async () => serializeSynonyms(getValue())
      )
    );
  }
}
