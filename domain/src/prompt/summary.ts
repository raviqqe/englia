import { buildPrompt, type Example } from "@raviqqe/prompt-engine";
import { appleDefinition, discoverDefinition } from "./fixtures.js";
import type { PartOfSpeechDefinition } from "src/part-of-speech-definition.js";
import type { WordDefinition } from "src/word-definition.js";

const defaultLocale = "en-US";
const defaultMinimumCharacterCount = 128;
const maximumDefinitionCount = 16;

const description = `
Summarize the definition of a given English word in the language represented by a specified language code given the word's definitions.
`.trim();

const findDefinitionDescriptions = ({
  description,
  subDefinitions,
}: PartOfSpeechDefinition): string[] => [
  description,
  ...subDefinitions.flatMap(findDefinitionDescriptions),
];

const buildInput = (
  word: string,
  definition: WordDefinition,
  locale: string,
  minimumCharacterCount: number,
): string =>
  [
    `Word: ${word}`,
    ...definition.etymologies
      .flatMap(({ partsOfSpeech }) =>
        partsOfSpeech.flatMap(({ definitions }) =>
          definitions.flatMap(findDefinitionDescriptions),
        ),
      )
      .filter(Boolean)
      .slice(0, maximumDefinitionCount)
      .map((description, index) => `Definition ${index + 1}: ${description}`),
    `Language: ${locale}`,
    `Minimum character count: ${minimumCharacterCount}`,
  ]
    .filter(Boolean)
    .join("\n");

const examples: [Example, ...Example[]] = [
  {
    input: buildInput("apple", appleDefinition, defaultLocale, 100),
    output: `
The word "apple" refers to a round fruit from the Malus tree, especially Malus domestica, and also the tree itself or its wood.
`.trim(),
  },
  {
    input: buildInput("discover", discoverDefinition, "ja-JP", 80),
    output: `
「discover」は、初めて何かを見つけたり学んだりすることを指します。また、覆いを取り除くことや、情報を明らかにすること、訴訟における証拠開示のために人を尋問することも含まれます。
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
    description,
    examples,
    buildInput(
      word,
      definition,
      options.locale ?? defaultLocale,
      options.minimumCharacterCount ?? defaultMinimumCharacterCount,
    ),
  );
