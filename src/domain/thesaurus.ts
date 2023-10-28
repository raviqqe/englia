import { parseLines, stringifyLines } from "@raviqqe/hidash/json";
import { map } from "@raviqqe/hidash/promise";
import {
  toByteStream,
  toIterable,
  toStream,
  toStringStream,
} from "@raviqqe/hidash/stream";
import { isLowerCase, isUpperCase } from "@raviqqe/hidash/string";
import { number, object, parse, string } from "valibot";
import { normalizeText } from "./text.js";

export interface ThesaurusWord {
  word: string;
  probability: number;
}

const thesaurusWordType = object({
  probability: number(),
  word: string(),
});

export const validateThesaurusWord = (word: unknown): ThesaurusWord =>
  parse(thesaurusWordType, word);

export const normalizeThesaurusWordProbabilities = (
  words: ThesaurusWord[],
): ThesaurusWord[] => {
  if (!words.length) {
    return words;
  }

  const probabilities = words.map(({ probability }) => probability);
  const minimum = Math.min(...probabilities);
  const unit = Math.max(...probabilities) - minimum;

  return words.map(({ probability, ...rest }) => ({
    ...rest,
    probability: unit && (probability - minimum) / unit,
  }));
};

export const serializeThesaurusWords = (
  words: AsyncIterable<ThesaurusWord>,
): ReadableStream<Uint8Array> => toByteStream(toStream(stringifyLines(words)));

export const deserializeThesaurusWords = (
  stream: ReadableStream<Uint8Array>,
): AsyncIterable<ThesaurusWord> =>
  map(parseLines(toIterable(toStringStream(stream))), validateThesaurusWord);

export const areThesaurusWordsValid = (
  word: string,
  words: ThesaurusWord[],
): boolean => {
  word = normalizeText(word);

  return (
    !words.length ||
    !word[0] ||
    ((isUpperCase(word[0]) ||
      words.some(({ word }) => isLowerCase(word[0] ?? ""))) &&
      new Set([word, ...words.map(({ word }) => word)]).size ===
        words.length + 1)
  );
};
