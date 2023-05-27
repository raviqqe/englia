import { z } from "zod";
import configuration from "@/configuration.json";

const wordType = z.string().max(configuration.limit.wordLength);

export const validateWord = (word: unknown): string => wordType.parse(word);

export const validateWords = (words: unknown): string[] =>
  z.array(wordType).parse(words);

export const validateToken = (token: unknown): string =>
  z.string().max(configuration.limit.tokenLength).parse(token);
