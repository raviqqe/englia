import { z } from "zod";
import { type WordDefinition } from "./word-definition";
import { PartOfSpeechDefinition } from "./part-of-speech-definition";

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

  const partOfSpeechDefinition = findDefinition(partOfSpeech.definitions);

  if (!partOfSpeechDefinition) {
    throw new Error("Part of speech definition not found");
  }

  return {
    definition: partOfSpeechDefinition,
    partOfSpeech: partOfSpeech.partOfSpeech,
  };
};

const findDefinition = (
  definitions: PartOfSpeechDefinition[]
): string | null => {
  return (
    definitions
      .map(
        ({ description, subDefinitions }) =>
          description || findDefinition(subDefinitions)
      )
      .find(Boolean) || null
  );
};

export const simpleWordDefinitionType = z.object({
  definition: z.string().min(1),
  partOfSpeech: z.string().min(1),
});
