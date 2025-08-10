import type { SummaryOptions } from "@dictionary/domain";
import type {
  DictionaryService,
  SummaryGenerationService,
} from "~/infrastructure.js";

export class SummaryFinder {
  private readonly summaryGenerationService: SummaryGenerationService;
  private readonly dictionaryService: DictionaryService;

  public constructor(
    summaryGenerationService: SummaryGenerationService,
    dictionaryService: DictionaryService,
  ) {
    this.summaryGenerationService = summaryGenerationService;
    this.dictionaryService = dictionaryService;
  }

  public async *find(
    word: string,
    options: SummaryOptions = {},
  ): AsyncIterable<string> {
    const definition = await this.dictionaryService.search(word);

    if (!definition) {
      throw new Error(`No word definition found for "${word}"`);
    }

    yield* this.summaryGenerationService.generate(word, definition, options);
  }
}
