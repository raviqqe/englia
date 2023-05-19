import { z } from "zod";
import { type WordDefinition } from "./word-definition";

export interface SimpleWordDefinition {
  definition: string;
  partOfSpeech: string;
}

export const convertToSimpleDefinition = (
  definition: WordDefinition
): SimpleWordDefinition => {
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
    definition: partOfSpeechDefinition.description,
    partOfSpeech: partOfSpeech.partOfSpeech,
  };
};

export const simpleWordDefinitionType = z.object({
  definition: z.string().min(1),
  partOfSpeech: z.string().min(1),
});
