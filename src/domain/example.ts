import { normalizeText } from "./text.js";

export const validateExamples = (text: string): boolean => {
  const examples = text.split("\n").map(normalizeText).filter(Boolean);

  return examples.length > 0;
};
