import { type ClearableCache } from "./clearable-cache.js";
import { type StreamCache } from "./stream-cache.js";
import {
  type Synonym,
  serializeSynonyms,
  deserializeSynonyms,
} from "@/domain.js";

export class SynonymCache implements ClearableCache {
  constructor(private readonly cache: StreamCache & ClearableCache) {}

  public async *getOrSet(
    word: string,
    getValue: () => AsyncIterable<Synonym>
  ): AsyncIterable<Synonym> {
    yield* deserializeSynonyms(
      await this.cache.getOrSet(
        word,
        // eslint-disable-next-line @typescript-eslint/require-await
        async () => serializeSynonyms(getValue())
      )
    );
  }

  public async clear(key: string): Promise<void> {
    await this.cache.clear(key);
  }
}
