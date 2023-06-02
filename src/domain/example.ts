import { normalizeText, tokenize } from "./text.js";

export const areExamplesValid = (text: string, words: string[]): boolean => {
  const examples = text.split("\n").map(normalizeText).filter(Boolean);

  return (
    examples.length > 0 && examples.every((text) => isExampleValid(text, words))
  );
};

const isExampleValid = (text: string, words: string[]): boolean =>
  tokenize(text).some((token) => words.includes(token.value.toLowerCase()));
