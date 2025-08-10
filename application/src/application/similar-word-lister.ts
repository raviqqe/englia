import { normalizeText } from "@dictionary/domain";
import { sortBy } from "@raviqqe/loscore";
import { distance } from "fastest-levenshtein";
import type { Cache, WordSuggestionService } from "~/infrastructure.js";

const maxDistance = 4;
const distanceCalculationLimit = 100;

export class SimilarWordLister {
  private readonly suggestionService: WordSuggestionService;
  private readonly cache: Cache<string[]>;
  private readonly limit: number;

  public constructor(
    suggestionService: WordSuggestionService,
    cache: Cache<string[]>,
    limit: number,
  ) {
    this.suggestionService = suggestionService;
    this.cache = cache;
    this.limit = limit;
  }

  public async list(word: string): Promise<string[]> {
    return this.cache.getOrSet(word, () => this.findWithoutCache(word));
  }

  private async findWithoutCache(word: string): Promise<string[]> {
    word = normalizeText(word);

    return sortBy(
      (await this.suggestionService.suggest(word))
        .slice(0, distanceCalculationLimit)
        .filter((other) => word.toLowerCase() !== other.toLowerCase())
        .map((other) => ({ distance: distance(word, other), word: other }))
        .filter(({ distance }) => distance < maxDistance),
      ({ distance }) => distance,
    )
      .slice(0, this.limit)
      .map(({ word }) => word);
  }
}
