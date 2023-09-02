import { parseLines, stringifyLines } from "@raviqqe/hidash/json";
import { map } from "@raviqqe/hidash/promise";
import {
  toByteStream,
  toIterable,
  toStream,
  toStringStream,
} from "@raviqqe/hidash/stream";
import { isLowerCase, isUpperCase } from "@raviqqe/hidash/string";
import { z } from "zod";
import { normalizeText } from "./text.js";

export interface ThesaurusWord {
  word: string;
  probability: number;
}

const synonymType = z.object({ probability: z.number(), word: z.string() });

export const validateSynonym = (synonym: unknown): ThesaurusWord =>
  synonymType.parse(synonym);

export const normalizeSynonymProbabilities = (
  synonyms: ThesaurusWord[],
): ThesaurusWord[] => {
  if (!synonyms.length) {
    return synonyms;
  }

  const probabilities = synonyms.map(({ probability }) => probability);
  const minimum = Math.min(...probabilities);
  const unit = Math.max(...probabilities) - minimum;

  return synonyms.map(({ probability, ...rest }) => ({
    ...rest,
    probability: unit && (probability - minimum) / unit,
  }));
};

export const serializeSynonyms = (
  synonyms: AsyncIterable<ThesaurusWord>,
): ReadableStream<Uint8Array> =>
  toByteStream(toStream(stringifyLines(synonyms)));

export const deserializeSynonyms = (
  stream: ReadableStream<Uint8Array>,
): AsyncIterable<ThesaurusWord> =>
  map(parseLines(toIterable(toStringStream(stream))), validateSynonym);

export const areSynonymsValid = (
  word: string,
  synonyms: ThesaurusWord[],
): boolean => {
  word = normalizeText(word);

  return (
    !synonyms.length ||
    !word[0] ||
    ((isUpperCase(word[0]) ||
      synonyms.some(({ word }) => isLowerCase(word[0] ?? ""))) &&
      new Set([word, ...synonyms.map(({ word }) => word)]).size ===
        synonyms.length + 1)
  );
};
