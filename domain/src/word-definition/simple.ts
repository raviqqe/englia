import {
  array,
  InferInput,
  minLength,
  object,
  parse,
  pipe,
  string,
} from "valibot";
import { type PartOfSpeechDefinition } from "../part-of-speech-definition.js";
import {
  type WordDefinition,
  filterCommonDefinitions,
} from "../word-definition.js";
import { formatDescription } from "./utility.js";
import { unique } from "@raviqqe/loscore";

const partOfSpeechType = pipe(string(), minLength(1));

const simpleWordDefinitionType = object({
  description: pipe(string(), minLength(1)),
  partOfSpeech: pipe(string(), minLength(1)),
  partsOfSpeech: pipe(array(partOfSpeechType), minLength(1)),
});

export type SimpleWordDefinition = InferInput<typeof simpleWordDefinitionType>;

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
        partsOfSpeech: getPartsOfSpeech(definition),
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

const getPartsOfSpeech = (definition: WordDefinition): string[] => [
  ...unique(
    filterCommonDefinitions(definition).etymologies.flatMap(
      ({ partsOfSpeech }) =>
        partsOfSpeech.flatMap(({ partOfSpeech }) => partOfSpeech),
    ),
  ),
];

export const validateSimpleWordDefinition = (
  definition: unknown,
): SimpleWordDefinition => parse(simpleWordDefinitionType, definition);
