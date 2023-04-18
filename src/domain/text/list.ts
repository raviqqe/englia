import { compact } from "lodash-unified";
import { normalizeText } from "./normalization";

export const parseList = (text: string): string[] =>
  compact(
    text.split("\n").map((line) => normalizeText(line.replace(/^\s*-\s*/, "")))
  );
