import { type IWordDefinition } from "@/domain";
import { type WordSearcher, type IErrorReporter } from "@/infrastructure";

export class FallbackWordSearcher implements WordSearcher {
  constructor(
    private readonly primarySearcher: WordSearcher,
    private readonly fallbackSearcher: WordSearcher,
    private readonly errorReporter: IErrorReporter
  ) {}

  public async search(word: string): Promise<IWordDefinition | null> {
    try {
      const definition = await this.primarySearcher.search(word);

      if (definition) {
        return definition;
      }
    } catch (error) {
      await this.errorReporter.report(error, { word });
    }

    const definition = await this.fallbackSearcher.search(word);

    if (definition) {
      await this.errorReporter.report(new Error("Word definition missing"), {
        word,
      });
    }

    return definition;
  }
}
