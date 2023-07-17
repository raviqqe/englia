import { z } from "zod";
import { type PartOfSpeechDefinition } from "../part-of-speech-definition.js";
import {
  type WordDefinition,
  filterCommonDefinitions,
} from "../word-definition.js";
import { formatDescription } from "./utility.js";

export interface SimpleWordDefinition {
  description: string;
  partOfSpeech: string;
}

export const convertToSimpleDefinition = (
  definition: WordDefinition,
): SimpleWordDefinition => {
  const commonDefinition = filterCommonDefinitions(definition);
  const simpleDefinition =
    (commonDefinition && convertDefinition(commonDefinition)) ??
    convertDefinition(definition);

  if (!simpleDefinition) {
    throw new Error("Simple definition not defined");
  }

  return simpleDefinition;
};

const convertDefinition = (
  definition: WordDefinition,
): SimpleWordDefinition | null => {
  const partOfSpeech = definition.etymologies[0]?.partsOfSpeech[0];

  if (!partOfSpeech) {
    return null;
  }

  const partOfSpeechDefinition = findPartOfSpeechDefinition(
    partOfSpeech.definitions,
  );

  return partOfSpeechDefinition
    ? {
        description: formatDescription(partOfSpeechDefinition),
        partOfSpeech: partOfSpeech.partOfSpeech,
      }
    : null;
};

const findPartOfSpeechDefinition = (
  definitions: PartOfSpeechDefinition[],
): string | null =>
  definitions
    .map(
      ({ description, subDefinitions }) =>
        description || findPartOfSpeechDefinition(subDefinitions),
    )
    .find(Boolean) || null;

const simpleWordDefinitionType = z.object({
  description: z.string().min(1),
  partOfSpeech: z.string().min(1),
});

export const validateSimpleWordDefinition = (
  definition: unknown,
): SimpleWordDefinition => simpleWordDefinitionType.parse(definition);
