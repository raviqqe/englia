import { type WordDefinition } from "@/domain.js";
import { type WordSearcher, type ErrorReporter } from "@/infrastructure.js";

export class FallbackWordSearcher implements WordSearcher {
  constructor(
    private readonly primarySearcher: WordSearcher,
    private readonly fallbackSearcher: WordSearcher,
    private readonly errorReporter: ErrorReporter,
    private readonly ignoredWords: string[]
  ) {}

  public async search(word: string): Promise<WordDefinition | null> {
    try {
      const definition = await this.primarySearcher.search(word);

      if (definition) {
        return definition;
      }
    } catch (error) {
      await this.errorReporter.report(error, { word });
    }

    const definition = await this.fallbackSearcher.search(word);

    if (definition && !this.ignoredWords.includes(word)) {
      await this.errorReporter.report(new Error("Word definition missing"), {
        word,
      });
    }

    return definition;
  }
}
