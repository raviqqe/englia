import { normalizeText } from "@/domain";
import { IWordSuggestionService } from "@/infrastructure";

export class WordSuggester {
  constructor(
    private readonly wordSuggestionService: IWordSuggestionService,
    private readonly wordLimit: number
  ) {}

  public async suggest(input: string): Promise<string[]> {
    return (
      await this.wordSuggestionService.suggest(normalizeText(input))
    ).slice(0, this.wordLimit);
  }
}
