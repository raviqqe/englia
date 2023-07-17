import { type DeletableCache } from "./deletable-cache.js";
import { type StreamCache } from "./stream-cache.js";
import {
  type Synonym,
  serializeSynonyms,
  deserializeSynonyms,
} from "@/domain.js";

export class SynonymCache implements DeletableCache {
  constructor(private readonly cache: StreamCache & DeletableCache) {}

  public async *getOrSet(
    word: string,
    getValue: () => AsyncIterable<Synonym>,
  ): AsyncIterable<Synonym> {
    yield* deserializeSynonyms(
      await this.cache.getOrSet(
        word,
        // eslint-disable-next-line @typescript-eslint/require-await
        async () => serializeSynonyms(getValue()),
      ),
    );
  }

  public async delete(key: string): Promise<void> {
    await this.cache.delete(key);
  }
}
