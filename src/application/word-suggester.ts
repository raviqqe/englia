import { normalizeText } from "@/domain/index.js";
import { type IWordSuggester } from "@/infrastructure/index.js";

export class WordSuggester {
  constructor(
    private readonly wordSuggester: IWordSuggester,
    private readonly wordLimit: number
  ) {}

  public async suggest(input: string): Promise<string[]> {
    input = normalizeText(input);

    return input
      ? (await this.wordSuggester.suggest(input)).slice(0, this.wordLimit)
      : [];
  }
}
