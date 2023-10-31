import { normalizeText } from "./normalization.js";

export const parseList = (text: string): string[] =>
  text
    .split("\n")
    .map((line) => normalizeText(line.replace(/^\s*-\s*/, "")))
    .filter(Boolean);
