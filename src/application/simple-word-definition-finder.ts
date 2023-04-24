import {
  convertToSimpleDefinition,
  type SimpleWordDefinition,
} from "@/domain.js";
import { type WordSearcher } from "@/infrastructure.js";

export class SimpleWordDefinitionFinder {
  constructor(private readonly wordSearcher: WordSearcher) {}

  public async search(word: string): Promise<SimpleWordDefinition> {
    const definition = await this.wordSearcher.search(word);

    if (!definition) {
      throw new Error("Word definition not found");
    }

    return convertToSimpleDefinition(definition);
  }
}
