import { type IWordDefinition } from "@/domain/index";
import {
  type IWordSearcher,
  type IErrorReporter,
} from "@/infrastructure/index";

export class FallbackWordSearcher implements IWordSearcher {
  constructor(
    private readonly searchers: IWordSearcher[],
    private readonly errorReporter: IErrorReporter
  ) {}

  public async search(word: string): Promise<IWordDefinition | null> {
    let lastError: unknown = null;

    for (const searcher of this.searchers) {
      try {
        return await searcher.search(word);
      } catch (error) {
        this.errorReporter.report(error, { word });
        lastError = error;
      }
    }

    throw lastError;
  }
}
