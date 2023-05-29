import { z } from "zod";
import { queryRouteHeaders } from "@/app/utility.js";
import { wordType } from "@/domain/validation.js";
import { wordDescriptionLister } from "@/main/edge.js";
import { server } from "../server.js";

export const runtime = "edge";

export const GET = server.query(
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
