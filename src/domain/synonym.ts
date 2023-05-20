import { parseLines, stringifyLines } from "@raviqqe/hidash/json.js";
import { map } from "@raviqqe/hidash/promise.js";
import {
  toByteStream,
  toIterable,
  toStream,
  toStringStream,
} from "@raviqqe/hidash/stream.js";
import { z } from "zod";

export interface Synonym {
  word: string;
  similarity: number;
}

const synonymType = z.object({ similarity: z.number(), word: z.string() });

export const validateSynonym = (synonym: unknown): Synonym =>
  synonymType.parse(synonym);

export const normalizeSynonymSimilarities = (
  synonyms: Synonym[]
): Synonym[] => {
  if (!synonyms.length) {
    return synonyms;
  }

  const similarities = synonyms.map(({ similarity }) => similarity);
  const minimum = Math.min(...similarities);
  const unit = Math.max(...similarities) - minimum;

  return synonyms.map(({ similarity, ...rest }) => ({
    ...rest,
    similarity: unit && (similarity - minimum) / unit,
  }));
};

export const serializeSynonyms = (
  synonyms: AsyncIterable<Synonym>
): ReadableStream<Uint8Array> =>
  toByteStream(toStream(stringifyLines(synonyms)));

export const deserializeSynonyms = (
  stream: ReadableStream<Uint8Array>
): AsyncIterable<Synonym> =>
  map(parseLines(toIterable(toStringStream(stream))), validateSynonym);
