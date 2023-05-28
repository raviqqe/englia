import { query } from "onerpc";
import { z } from "zod";
import { queryRouteHeaders } from "@/app/utilities.js";
import { wordType } from "@/domain/validation.js";
import { wordDescriptionLister } from "@/main/edge.js";

export const runtime = "edge";

export const GET = query(
  z.object({
    partOfSpeech: z.optional(wordType),
    word: wordType,
  }),
  z.array(z.string()),
  ({ partOfSpeech, word }) =>
    wordDescriptionLister.list(word, { partOfSpeech }),
  {
    headers: queryRouteHeaders,
    path: "/api/descriptions",
  }
);
