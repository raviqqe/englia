import {
  convertToSimpleDefinition,
  type SimpleWordDefinition,
} from "@/domain.js";
import { type DictionaryService } from "@/infrastructure.js";

export class SimpleWordDefinitionFinder {
  constructor(private readonly dictionaryService: DictionaryService) {}

  public async find(word: string): Promise<SimpleWordDefinition | null> {
    const definition = await this.dictionaryService.search(word);

    return definition && convertToSimpleDefinition(definition);
  }
}
