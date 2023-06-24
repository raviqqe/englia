import { type Example, buildPrompt } from "@raviqqe/prompt-engine";

const buildDescription = (limit: number): string =>
  `
Show ${limit} sentences of example usage of a given word for a given part of speech and definition of the word.
You can also use the word's variants instead of the word itself if any are given.
Variants, parts of speech, and definitions may or may not be provided.

# Output format

- Each sentence must start in a new line.
- Each sentence must start immediately in each line and end with proper punctuation.
- Each sentence must include the word or one of its variants.
- You should show only the sentences with no prologue text.
- You must respect a given part of speech and definition of the word.
  - If no part of speech is given, you should use the most common part of speech of the word.
  - If no definition is given, you should use the most common definition of the word.
- You must keep the form of the given word and its variants.
  - For example, you cannot use the word "discovery" if a given word is "discover" and given variants are "discovers" and "discovered".
- If you cannot show any sentence for any reason, you must output empty text.
`.trim();

const buildInput = (
  word: string,
  variants: string[],
  { partOfSpeech, description }: ExampleOptions
): string => {
  return [
    `Word: ${word}`,
    variants.length ? `Variants: ${variants.join(", ")}` : null,
    partOfSpeech ? `Part of speech: ${partOfSpeech}` : null,
    description ? `Definition: ${description}` : null,
  ]
    .filter(Boolean)
    .join("\n");
};

const examples: [Example, ...Example[]] = [
  {
    input: buildInput("apple", [], {}),
    output: `
I love to eat apples for a healthy snack.
The apple pie my grandmother makes is the best.
The teacher gave each student an apple as a reward.
`.trim(),
  },
  {
    input: buildInput("discover", ["discovers", "discovered"], {
      description: "To find something for the first time.",
      partOfSpeech: "verb",
    }),
    output: `
I discovered a new restaurant in town that serves amazing sushi.
After years of searching, the archaeologist finally discovered the lost city.
She was surprised to discover that her favorite author was actually her neighbor.
`.trim(),
  },
];

interface ExampleOptions {
  partOfSpeech?: string;
  description?: string;
  limit?: number;
}

export const buildExamplePrompt = (
  word: string,
  variants: string[],
  options: ExampleOptions
): string => {
  return buildPrompt(
    buildDescription(options.limit ?? 1),
    examples,
    buildInput(word, variants, options)
  );
};
