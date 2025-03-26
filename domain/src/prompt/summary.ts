import { buildPrompt, type Example } from "@raviqqe/prompt-engine";
import { WordDefinition } from "src/word-definition.js";

const defaultLocale = "en-US";
const defaultCharacterCount = 128;

const buildDescription = (locale: string, characterCount: number): string =>
  `
Summarize the definition of the English word, "{}" in the language represented by the language code of
\`${locale}\` with over ${characterCount} characters given a word and its definitions.
`.trim();

const buildInput = (word: string, definition: WordDefinition): string => {
  return [
    `Word: ${word}`,
    ...definition.etymologies.flatMap(({ partsOfSpeech }) =>
      partsOfSpeech.map(({ definitions }) => definitions),
    ),
  ]
    .filter(Boolean)
    .join("\n");
};

const examples: [Example, ...Example[]] = [
  {
    input: buildInput("apple", { etymologies: [] }),
    output: `
I love to eat apples for a healthy snack.
The apple pie my grandmother makes is the best.
The teacher gave each student an apple as a reward.
`.trim(),
  },
  {
    input: buildInput("discover", { etymologies: [] }),
    output: `
I discovered a new restaurant in town that serves amazing sushi.
After years of searching, the archaeologist finally discovered the lost city.
She was surprised to discover that her favorite author was actually her neighbor.
`.trim(),
  },
];

interface SummaryOptions {
  locale?: string;
  characterCount?: number;
}

export const buildSummaryPrompt = (
  word: string,
  definition: WordDefinition,
  options: SummaryOptions,
): string =>
  buildPrompt(
    buildDescription(
      options.locale ?? defaultLocale,
      options.characterCount ?? defaultCharacterCount,
    ),
    examples,
    buildInput(word, definition),
  );
