import { normalizeText } from "@/domain";
import { IWordSuggester } from "@/infrastructure";

export class WordSuggester {
  constructor(
    private readonly wordSuggestionService: IWordSuggester,
    private readonly wordLimit: number
  ) {}

  public async suggest(input: string): Promise<string[]> {
    return (
      await this.wordSuggestionService.suggest(normalizeText(input))
    ).slice(0, this.wordLimit);
  }
}
