import { z } from "valibot";
import { queryRouteHeaders } from "@/app/utility.js";
import { wordType } from "@/domain/validation.js";
import { wordDescriptionLister, rpcServer } from "@/main/edge.js";

export const runtime = "edge";

export const GET = rpcServer.query(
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
  },
);
