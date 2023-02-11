import { normalizeText } from "@/domain";
import { IWordSuggestionService } from "@/infrastructure";

const wordLimit = 10;

export class WordSuggester {
  constructor(private readonly wordSuggestionService: IWordSuggestionService) {}

  public async suggest(input: string): Promise<string[]> {
    return (
      await this.wordSuggestionService.suggest(normalizeText(input))
    ).slice(0, wordLimit);
  }
}
