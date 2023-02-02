import { IErrorReporter } from "./error-reporter";
import { IWordDefinition } from "@/domain";
import { IWordSearcher } from "@/infrastructure/word-searcher";

export class FallbackWordSearcher implements IWordSearcher {
  constructor(
    private readonly searchers: IWordSearcher[],
    private readonly errorReporter: IErrorReporter
  ) {}

  public async search(word: string): Promise<IWordDefinition[]> {
    let lastError: unknown = null;

    for (const searcher of this.searchers) {
      try {
        return await searcher.search(word);
      } catch (error) {
        this.errorReporter.report(error as Error, { word });
        lastError = error;
      }
    }

    throw lastError;
  }
}
