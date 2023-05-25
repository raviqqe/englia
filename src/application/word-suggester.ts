import { normalizeText } from "@/domain.js";
import type * as infrastructure from "@/infrastructure.js";

export class WordSuggester {
  constructor(
    private readonly wordSuggester: infrastructure.WordSuggester,
    private readonly limit: number
  ) {}

  public async suggest(input: string): Promise<string[]> {
    input = normalizeText(input);

    return input
      ? (await this.wordSuggester.suggest(input)).slice(0, this.limit)
      : [];
  }
}
