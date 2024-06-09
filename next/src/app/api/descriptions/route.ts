import { wordType } from "@dictionary/domain/validation";
import { array, object, optional, string } from "valibot";
import { queryRouteHeaders } from "@/app/utility.js";
import { rpcServer } from "@/main/edge/rpc-server.js";
import { wordDescriptionLister } from "@/main/edge/word-description-lister.js";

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
