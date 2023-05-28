import { uniq } from "lodash-unified";
import { type Attribute } from "./attribute.js";
import { type Etymology } from "./etymology.js";
import { type PartOfSpeechDefinition } from "./part-of-speech-definition.js";

export * from "./word-definition/simple.js";

export interface WordDefinition {
  etymologies: Etymology[];
}

const uncommonAttributePrefixes = [
  "archaic",
  "obsolete",
  "slang",
  "rare",
  "sex",
];
const uncommonAttributeSuffixes = ["ology"];

export const isDefinitionCommon = (attributes: Attribute[]): boolean =>
  !attributes.some(
    ({ name }) =>
      uncommonAttributePrefixes.some((prefix) => name.startsWith(prefix)) ||
      uncommonAttributeSuffixes.some((suffix) => name.endsWith(suffix))
  );

export const getPartsOfSpeech = (definition: WordDefinition): string[] =>
  uniq(
    definition.etymologies.flatMap(({ partsOfSpeech }) =>
      partsOfSpeech.flatMap(({ partOfSpeech }) => partOfSpeech)
    )
  ).sort();

export const getDescriptions = (
  definition: WordDefinition,
  partOfSpeech?: string
): string[] =>
  definition.etymologies
    .flatMap(({ partsOfSpeech }) =>
      partsOfSpeech
        .filter(
          (definition) =>
            !partOfSpeech || definition.partOfSpeech === partOfSpeech
        )
        .flatMap(({ definitions }) =>
          definitions.flatMap(getPartOfSpeechDescriptions)
        )
    )
    .map(formatDescription);

const getPartOfSpeechDescriptions = ({
  attributes,
  description,
  subDefinitions,
}: PartOfSpeechDefinition): string[] =>
  isDefinitionCommon(attributes)
    ? [description, ...subDefinitions.flatMap(getPartOfSpeechDescriptions)]
    : [];

export const formatDescription = (description: string): string =>
  description.replace(/:$/, ".");
