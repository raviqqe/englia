import { buildPrompt, type Example } from "@raviqqe/prompt-engine";
import { type WordDefinition } from "src/word-definition.js";

const defaultLocale = "en-US";
const defaultMinimumCharacterCount = 128;

const buildDescription = (locale: string, characterCount: number): string =>
  `
Summarize the definition of the English word, "{}" in the language represented by the language code of
\`${locale}\` with over ${characterCount} characters given a word and its definitions.
`.trim();

const buildInput = (word: string, definition: WordDefinition): string =>
  [
    `Word: ${word}`,
    ...definition.etymologies.flatMap(({ partsOfSpeech }) =>
      partsOfSpeech.flatMap(({ definitions }) =>
        definitions.map(
          (definition, index) => `${index + 1}. ${definition.description}`,
        ),
      ),
    ),
  ]
    .filter(Boolean)
    .join("\n");

const examples: [Example, ...Example[]] = [
  {
    input: buildInput("apple", { etymologies: [] }),
    output: `
TODO
`.trim(),
  },
  {
    input: buildInput("discover", { etymologies: [] }),
    output: `
TODO
`.trim(),
  },
];

export interface SummaryOptions {
  locale?: string;
  minimumCharacterCount?: number;
}

export const buildSummaryPrompt = (
  word: string,
  definition: WordDefinition,
  options: SummaryOptions = {},
): string =>
  buildPrompt(
    buildDescription(
      options.locale ?? defaultLocale,
      options.minimumCharacterCount ?? defaultMinimumCharacterCount,
    ),
    examples,
    buildInput(word, definition),
  );
