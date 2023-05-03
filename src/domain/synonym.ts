import { map } from "@raviqqe/hidash/promise.js";
import {
  toByteStream,
  toIterable,
  toStream,
  toStringStream,
} from "@raviqqe/hidash/stream.js";
import { z } from "zod";
import { parseJsonLines, stringifyJsonLines } from "./json/json-lines";

export interface Synonym {
  word: string;
  similarity: number;
}

const synonymSchema = z.object({ similarity: z.number(), word: z.string() });

export const validateSynonym = (synonym: unknown): Synonym =>
  synonymSchema.parse(synonym);

export const serializeSynonyms = (
  synonyms: AsyncIterable<Synonym>
): ReadableStream<Uint8Array> =>
  toByteStream(toStream(stringifyJsonLines(synonyms)));

export const deserializeSynonyms = (
  stream: ReadableStream<Uint8Array>
): AsyncIterable<Synonym> =>
  map(parseJsonLines(toIterable(toStringStream(stream))), validateSynonym);
