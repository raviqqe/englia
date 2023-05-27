import { query } from "onerpc";
import { z } from "zod";
import { queryRouteHeaders } from "@/app/utilities.js";
import { validateWord } from "@/domain/validation.js";
import { wordDescriptionLister } from "@/main/edge.js";

export const runtime = "edge";

export const GET = query(
  z.object({
    partOfSpeech: z.optional(z.custom<string>(validateWord)),
    word: z.custom<string>(validateWord),
  }),
  z.array(z.string()),
  ({ partOfSpeech, word }) =>
    wordDescriptionLister.list(word, { partOfSpeech }),
  {
    headers: queryRouteHeaders,
    path: "/api/descriptions",
  }
);
