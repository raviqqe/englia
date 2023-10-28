import { array, maxLength, parse, string } from "valibot";
import configuration from "@/configuration.json";

export const wordType = string([maxLength(configuration.limit.wordLength)]);

export const descriptionType = string([
  maxLength(configuration.limit.descriptionLength),
]);

export const partOfSpeechType = string([
  maxLength(configuration.limit.wordLength),
]);

const wordArrayType = array(wordType);

const tokenType = string([maxLength(configuration.limit.tokenLength)]);

export const validateWord = (word: unknown): string => parse(wordType, word);

export const validateWords = (words: unknown): string[] =>
  parse(wordArrayType, words);

export const validateToken = (token: unknown): string =>
  parse(tokenType, token);
