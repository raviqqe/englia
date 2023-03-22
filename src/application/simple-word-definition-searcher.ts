import { SimpleWordDefinition } from "@/domain";
import { WordSearcher } from "@/infrastructure";

export class SimpleWordDefinitionSearcher {
  constructor(private readonly wordSearcher: WordSearcher) {}

  public async search(word: string): Promise<SimpleWordDefinition> {
    const definition = await this.wordSearcher.search(word);

    if (!definition) {
      throw new Error("Word definition not found");
    }

    const etymology = definition.etymologies[0];

    if (!etymology) {
      throw new Error("Etymology not found");
    }

    const partOfSpeech = etymology.partsOfSpeech[0];

    if (!partOfSpeech) {
      throw new Error("Part of speech not found");
    }

    const partOfSpeechDefinition = partOfSpeech.definitions[0];

    if (!partOfSpeechDefinition) {
      throw new Error("Part of speech definition not found");
    }

    return {
      partOfSpeech: partOfSpeech.partOfSpeech,
      definition: partOfSpeechDefinition.description,
    };
  }
}
