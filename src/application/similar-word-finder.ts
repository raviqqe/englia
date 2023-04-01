import { normalizeText } from "@/domain";
import type * as infrastructure from "@/infrastructure";
import { sortBy } from "lodash-unified";
import { distance } from "fastest-levenshtein";

export class SimilarWordFinder {
  constructor(
    private readonly wordSuggester: infrastructure.WordSuggester,
    private readonly limit: number
  ) {}

  public async suggest(input: string): Promise<string[]> {
    input = normalizeText(input);

    return input
      ? sortBy(await this.wordSuggester.suggest(input), (word) =>
          distance(word, input)
        ).slice(0, this.limit)
      : [];
  }
}
