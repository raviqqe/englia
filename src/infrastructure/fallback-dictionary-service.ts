import { type WordDefinition } from "@/domain.js";
import {
  type DictionaryService,
  type ErrorReporter,
} from "@/infrastructure.js";

export class FallbackDictionaryService implements DictionaryService {
  constructor(
    private readonly primaryService: DictionaryService,
    private readonly fallbackService: DictionaryService,
    private readonly errorReporter: ErrorReporter,
    private readonly ignoredWords: string[],
  ) {}

  public async search(word: string): Promise<WordDefinition | null> {
    try {
      const definition = await this.primaryService.search(word);

      if (definition) {
        return definition;
      }
    } catch (error) {
      await this.errorReporter.report(error, { word });
    }

    const definition = await this.fallbackService.search(word);

    if (definition && !this.ignoredWords.includes(word)) {
      await this.errorReporter.report(new Error("Word definition missing"), {
        word,
      });
    }

    return definition;
  }
}
