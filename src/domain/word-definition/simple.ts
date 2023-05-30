import { z } from "zod";
import { type PartOfSpeechDefinition } from "../part-of-speech-definition.js";
import { type WordDefinition } from "../word-definition.js";
import { formatDescription } from "./utility.js";

export interface SimpleWordDefinition {
  // TODO Rename this description.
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
    definition: formatDescription(partOfSpeechDefinition),
    partOfSpeech: partOfSpeech.partOfSpeech,
  };
};

const findDefinition = (definitions: PartOfSpeechDefinition[]): string | null =>
  definitions
    .map(
      ({ description, subDefinitions }) =>
        description || findDefinition(subDefinitions)
    )
    .find(Boolean) || null;

const simpleWordDefinitionType = z.object({
  definition: z.string().min(1),
  partOfSpeech: z.string().min(1),
});

export const validateSimpleWordDefinition = (
  definition: unknown
): SimpleWordDefinition => simpleWordDefinitionType.parse(definition);
