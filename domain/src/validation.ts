import { array, maxLength, parse, pipe, string } from "valibot";
import { limit } from "./configuration.js";

export const wordType = pipe(string(), maxLength(limit.wordLength));

export const descriptionType = pipe(
  string(),
  maxLength(limit.descriptionLength),
);

export const partOfSpeechType = pipe(string(), maxLength(limit.wordLength));

const wordArrayType = array(wordType);

const tokenType = pipe(string(), maxLength(limit.tokenLength));

export const validateWord = (word: unknown): string => parse(wordType, word);

export const validateWords = (words: unknown): string[] =>
  parse(wordArrayType, words);

export const validateToken = (token: unknown): string =>
  parse(tokenType, token);
