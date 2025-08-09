import { unique } from "@raviqqe/loscore";
import { type Attribute, stringifyAttributes } from "./attribute.js";
import configuration from "./configuration.json" with { type: "json" };
import { type Etymology } from "./etymology.js";
import { type PartOfSpeechDefinition } from "./part-of-speech-definition.js";
import { formatDescription } from "./word-definition/utility.js";

export interface WordDefinition {
  etymologies: Etymology[];
}

export const isDefinitionCommon = (attributes: Attribute[]): boolean =>
  !attributes.some(({ name }) =>
    configuration.wiktionary.attributes.uncommon.some((pattern) =>
      name.includes(pattern),
    ),
  );

export const getCanonicalForm = (definition: WordDefinition): string => {
  const word = definition.etymologies[0]?.word;

  if (!word) {
    throw new Error("Canonical form not defined");
  }

  return word;
};

export const getPartsOfSpeech = (definition: WordDefinition): string[] => [
  ...unique(
    filterCommonDefinitions(definition).etymologies.flatMap(
      ({ partsOfSpeech }) =>
        partsOfSpeech.flatMap(({ partOfSpeech }) => partOfSpeech),
    ),
  ),
];

export const getDescriptions = (
  definition: WordDefinition,
  partOfSpeech?: string,
): string[] => [
  ...unique(
    filterCommonDefinitions(definition)
      .etymologies.flatMap(({ partsOfSpeech }) =>
        partsOfSpeech
          .filter(
            (definition) =>
              !partOfSpeech || definition.partOfSpeech === partOfSpeech,
          )
          .flatMap(({ definitions }) =>
            definitions.flatMap(getPartOfSpeechDescriptions),
          ),
      )
      .map(formatDescription),
  ),
];

const getPartOfSpeechDescriptions = ({
  attributes,
  description,
  subDefinitions,
}: PartOfSpeechDefinition): string[] =>
  isDefinitionCommon(attributes)
    ? [
        getAttributedDescription(attributes, description),
        ...subDefinitions.flatMap(getPartOfSpeechDescriptions),
      ]
    : [];

export const getAttributedDescription = (
  attributes: Attribute[],
  description: string,
): string => {
  const attributesString = stringifyAttributes(attributes);

  return (attributesString ? attributesString + " " : "") + description;
};

export const filterCommonDefinitions = (
  definition: WordDefinition,
): WordDefinition => {
  const etymologies = definition.etymologies
    .map(({ partsOfSpeech, ...rest }) => ({
      ...rest,
      partsOfSpeech: partsOfSpeech
        .map(({ definitions, ...rest }) => ({
          ...rest,
          definitions: filterPartOfSpeechDefinition(definitions),
        }))
        .filter(({ definitions }) => definitions.length),
    }))
    .filter(({ partsOfSpeech }) => partsOfSpeech.length);

  return {
    etymologies: etymologies.length ? etymologies : definition.etymologies,
  };
};

const filterPartOfSpeechDefinition = (
  definitions: PartOfSpeechDefinition[],
): PartOfSpeechDefinition[] =>
  definitions
    .filter(({ attributes }) => isDefinitionCommon(attributes))
    .map(({ subDefinitions, ...rest }) => ({
      ...rest,
      subDefinitions: filterPartOfSpeechDefinition(subDefinitions),
    }));
