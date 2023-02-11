import { normalizeText } from "@/domain";
import { IWordSuggestionService } from "@/infrastructure";

export class WordSuggester {
  constructor(private readonly wordSuggestionService: IWordSuggestionService) {}

  public async suggest(input: string): Promise<string[]> {
    return this.wordSuggestionService.suggest(normalizeText(input));
  }
}
