import {
  convertToSimpleDefinition,
  type SimpleWordDefinition,
} from "@dictionary/domain";
import type { DictionaryService } from "~/infrastructure.js";

export class SimpleWordDefinitionFinder {
  private readonly dictionaryService: DictionaryService;

  public constructor(dictionaryService: DictionaryService) {
    this.dictionaryService = dictionaryService;
  }

  public async find(word: string): Promise<SimpleWordDefinition | null> {
    const definition = await this.dictionaryService.search(word);

    return definition && convertToSimpleDefinition(definition);
  }
}
