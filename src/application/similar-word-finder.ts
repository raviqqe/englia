import { distance } from "fastest-levenshtein";
import { sortBy } from "lodash-unified";
import type * as infrastructure from "@/infrastructure";

export class SimilarWordFinder {
  constructor(
    private readonly wordSuggester: infrastructure.WordSuggester,
    private readonly limit: number
  ) {}

  public async find(word: string): Promise<string[]> {
    return word
      ? sortBy(await this.wordSuggester.suggest(word), (other) =>
          distance(word, other)
        ).slice(0, this.limit)
      : [];
  }
}
