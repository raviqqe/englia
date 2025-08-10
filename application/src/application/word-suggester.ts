import { normalizeText } from "@dictionary/domain";
import type { WordSuggestionService } from "~/infrastructure.js";

export class WordSuggester {
  private readonly suggestionService: WordSuggestionService;
  private readonly limit: number;

  public constructor(suggestionService: WordSuggestionService, limit: number) {
    this.suggestionService = suggestionService;
    this.limit = limit;
  }

  public async suggest(input: string): Promise<string[]> {
    input = normalizeText(input);

    return input
      ? (await this.suggestionService.suggest(input)).slice(0, this.limit)
      : [];
  }
}
