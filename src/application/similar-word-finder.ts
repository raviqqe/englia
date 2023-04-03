import { distance } from "fastest-levenshtein";
import { sortBy } from "lodash-unified";
import { normalizeText } from "@/domain";
import { type WordSuggester, type Cache } from "@/infrastructure";

const maxDistance = 4;
const distanceCalculationLimit = 100;

export class SimilarWordFinder {
  constructor(
    private readonly wordSuggester: WordSuggester,
    private readonly cache: Cache<string[]>,
    private readonly limit: number
  ) {}

  public async find(word: string): Promise<string[]> {
    return this.cache.getOrSet(word, () => this.findWithoutCache(word));
  }

  private async findWithoutCache(word: string): Promise<string[]> {
    word = normalizeText(word);

    return sortBy(
      (await this.wordSuggester.suggest(word))
        .slice(0, distanceCalculationLimit)
        .filter(
          (other) =>
            word.toLowerCase() !== other.toLowerCase() && !/-$/.test(other)
        )
        .map((other) => ({ distance: distance(word, other), word: other }))
        .filter(({ distance }) => distance < maxDistance),
      "distance"
    )
      .slice(0, this.limit)
      .map(({ word }) => word);
  }
}
