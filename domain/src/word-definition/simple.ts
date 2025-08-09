import { minLength, object, parse, pipe, string } from "valibot";
import { type PartOfSpeechDefinition } from "../part-of-speech-definition.js";
import {
  filterCommonDefinitions,
  type WordDefinition,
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
    convertDefinition(commonDefinition) ?? convertDefinition(definition);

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
    .find(Boolean) ?? null;

export const simpleWordDefinitionType = object({
  description: pipe(string(), minLength(1)),
  partOfSpeech: pipe(string(), minLength(1)),
});

export const validateSimpleWordDefinition = (
  definition: unknown,
): SimpleWordDefinition => parse(simpleWordDefinitionType, definition);
