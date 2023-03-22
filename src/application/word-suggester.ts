import { normalizeText } from "@/domain";
import type * as infrastructure from "@/infrastructure";

export class WordSuggester {
  constructor(
    private readonly wordSuggester: infrastructure.WordSuggester,
    private readonly wordLimit: number
  ) {}

  public async suggest(input: string): Promise<string[]> {
    input = normalizeText(input);

    return input
      ? (await this.wordSuggester.suggest(input)).slice(0, this.wordLimit)
      : [];
  }
}
