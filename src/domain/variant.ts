import { uniq } from "lodash-unified";
import { type WordDefinition } from "./word-definition.js";

export const getWordVariants = (definition: WordDefinition): string[] =>
  uniq(
    definition.etymologies.flatMap((etymology) =>
      etymology.partsOfSpeech.flatMap(({ attributes }) =>
        attributes.flatMap(({ values }) => values.map(({ value }) => value))
      )
    )
  );
