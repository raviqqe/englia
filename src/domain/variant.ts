import { uniq } from "lodash-unified";
import { type WordDefinition } from "./word-definition";

export const getVariants = (definition: WordDefinition): string[] =>
  uniq(
    definition.etymologies.flatMap((etymology) =>
      etymology.partsOfSpeech.flatMap(({ attributes }) =>
        attributes.flatMap(({ values }) => values.map(({ value }) => value))
      )
    )
  );
