import type { WordDefinition } from "@dictionary/domain";
import type { DictionaryService } from "~/infrastructure.js";

export class WordDefinitionFinder {
  private readonly dictionaryService: DictionaryService;

  public constructor(dictionaryService: DictionaryService) {
    this.dictionaryService = dictionaryService;
  }

  public async find(word: string): Promise<WordDefinition | null> {
    return this.dictionaryService.search(word);
  }
}
