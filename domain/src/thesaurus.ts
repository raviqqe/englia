import { parseLines, stringifyLines } from "@raviqqe/hidash/json";
import { isLowerCase, isUpperCase } from "@raviqqe/loscore";
import { map, toStream } from "@raviqqe/loscore/async";
import { number, object, parse, string } from "valibot";
import { normalizeText } from "./text.js";

export interface ThesaurusWord {
  probability: number;
  word: string;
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
): ReadableStream<Uint8Array<ArrayBuffer>> =>
  toStream(stringifyLines(words)).pipeThrough(
    new TextEncoderStream(),
  ) as ReadableStream<Uint8Array<ArrayBuffer>>;

export const deserializeThesaurusWords = (
  stream: ReadableStream<Uint8Array<ArrayBuffer>>,
): AsyncIterable<ThesaurusWord> =>
  map(
    parseLines(stream.pipeThrough(new TextDecoderStream())),
    validateThesaurusWord,
  );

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
