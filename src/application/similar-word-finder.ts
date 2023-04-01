import { distance } from "fastest-levenshtein";
import { sortBy } from "lodash-unified";
import { type WordSuggester, type Cache } from "@/infrastructure";

const distanceCalculationLimit = 100;

export class SimilarWordFinder {
  constructor(
    private readonly wordSuggester: WordSuggester,
    private readonly cache: Cache<string[]>,
    private readonly limit: number
  ) {}

  public async find(word: string): Promise<string[]> {
    return (
      (await this.cache.getOrSet(word, () => this.findWithoutCache(word))) ?? []
    );
  }

  private async findWithoutCache(word: string): Promise<string[]> {
    return sortBy(
      (await this.wordSuggester.suggest(word)).slice(
        0,
        distanceCalculationLimit
      ),
      (other) => distance(word, other)
    ).slice(0, this.limit);
  }
}
