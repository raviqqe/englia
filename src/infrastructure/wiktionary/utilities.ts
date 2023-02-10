import { normalizeText } from "@/domain";

export const removeAnnotations = (text: string): string =>
  normalizeText(text.replace(/\[[^\]]*\]/g, ""));
