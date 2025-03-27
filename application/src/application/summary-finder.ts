import {
  DictionaryService,
  SummaryGenerationService,
} from "~/infrastructure.js";

export class SummaryFinder {
  private readonly summaryGenerationService: SummaryGenerationService;
  private readonly dictionaryService: DictionaryService;

  constructor(
    SummaryGenerationService: SummaryGenerationService,
    dictionaryService: DictionaryService,
  ) {
    this.summaryGenerationService = SummaryGenerationService;
    this.dictionaryService = dictionaryService;
  }

  public generate(word: string): AsyncIterable<string> {
    const definition = await this.dictionaryService.search(word);

    if (definition) {
      throw new Error(`No word definition found for "${word}"`);
    }

    return this.summaryGenerationService.generate(word, definition, options);
  }
}
