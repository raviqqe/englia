import { array, maxLength, parse, pipe, string } from "valibot";
import configuration from "./configuration.json" with { type: "json" };

export const wordType = pipe(
  string(),
  maxLength(configuration.limit.wordLength),
);

export const descriptionType = pipe(
  string(),
  maxLength(configuration.limit.descriptionLength),
);

export const partOfSpeechType = pipe(
  string(),
  maxLength(configuration.limit.wordLength),
);

const wordArrayType = array(wordType);

const tokenType = pipe(string(), maxLength(configuration.limit.tokenLength));

export const validateWord = (word: unknown): string => parse(wordType, word);

export const validateWords = (words: unknown): string[] =>
  parse(wordArrayType, words);

export const validateToken = (token: unknown): string =>
  parse(tokenType, token);
