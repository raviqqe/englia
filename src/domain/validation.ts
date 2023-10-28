import { z } from "valibot";
import configuration from "@/configuration.json";

export const wordType = z.string().max(configuration.limit.wordLength);

export const descriptionType = z
  .string()
  .max(configuration.limit.descriptionLength);

export const partOfSpeechType = z.string().max(configuration.limit.wordLength);

const wordArrayType = z.array(wordType);

const tokenType = z.string().max(configuration.limit.tokenLength);

export const validateWord = (word: unknown): string => wordType.parse(word);

export const validateWords = (words: unknown): string[] =>
  wordArrayType.parse(words);

export const validateToken = (token: unknown): string => tokenType.parse(token);
