import { type WordDefinitionFinder } from "./word-definition-finder.js";
import {
  convertToSimpleDefinition,
  type SimpleWordDefinition,
} from "@/domain.js";

export class SimpleWordDefinitionFinder {
  // TODO Accept a dictionary service directly.
  constructor(private readonly definitionFinder: WordDefinitionFinder) {}

  public async find(word: string): Promise<SimpleWordDefinition> {
    const definition = await this.definitionFinder.find(word);

    if (!definition) {
      throw new Error("Word definition not found");
    }

    return convertToSimpleDefinition(definition);
  }
}
