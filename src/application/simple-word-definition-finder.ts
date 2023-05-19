import { convertToSimpleDefinition, type SimpleWordDefinition } from "@/domain";
import { type DictionaryService } from "@/infrastructure";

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
