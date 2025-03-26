import { normalizeText } from "./text.js";

export const isSummaryValid = (text: string, length: number): boolean =>
  normalizeText(text).length >= length;
