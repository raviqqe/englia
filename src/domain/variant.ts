import { uniq } from "@raviqqe/loscore";
import { type WordDefinition } from "./word-definition.js";

export const listWordVariants = (definition: WordDefinition): string[] =>
  uniq(
    definition.etymologies.flatMap((etymology) =>
      etymology.partsOfSpeech.flatMap(({ attributes }) =>
        attributes.flatMap(({ values }) => values.map(({ value }) => value)),
      ),
    ),
  );
