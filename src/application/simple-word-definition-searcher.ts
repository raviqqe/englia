import { convertToSimpleDefinition, type SimpleWordDefinition } from "@/domain";
import { type WordSearcher } from "@/infrastructure";

export class SimpleWordDefinitionSearcher {
  constructor(private readonly wordSearcher: WordSearcher) {}

  public async search(word: string): Promise<SimpleWordDefinition> {
    const definition = await this.wordSearcher.search(word);

    if (!definition) {
      throw new Error("Word definition not found");
    }

    return convertToSimpleDefinition(definition);
  }
}
