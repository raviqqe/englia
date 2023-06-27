import { type DictionaryService } from "@/infrastructure.js";
import {
  convertToSimpleDefinition,
  type SimpleWordDefinition,
} from "@/domain.js";

export class SimpleWordDefinitionFinder {
  constructor(private readonly dictionaryService: DictionaryService) {}

  public async find(word: string): Promise<SimpleWordDefinition> {
    const definition = await this.dictionaryService.search(word);

    if (!definition) {
      throw new Error("Word definition not found");
    }

    return convertToSimpleDefinition(definition);
  }
}
