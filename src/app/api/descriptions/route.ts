import { array, object, optional, string } from "valibot";
import { queryRouteHeaders } from "@/app/utility.js";
import { wordType } from "@/domain/validation.js";
import { wordDescriptionLister } from "@/main/edge.js";
import { rpcServer } from "@/main/edge/rpc-server.js";

export const runtime = "edge";

export const GET = rpcServer.query(
  object({
    partOfSpeech: optional(wordType),
    word: wordType,
  }),
  array(string()),
  ({ partOfSpeech, word }) =>
    wordDescriptionLister.list(word, { partOfSpeech }),
  {
    headers: queryRouteHeaders,
    path: "/api/descriptions",
  },
);
