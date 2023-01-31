export const normalizeText = (word: string): string =>
  word.replace(/\s+/g, " ").trim();
