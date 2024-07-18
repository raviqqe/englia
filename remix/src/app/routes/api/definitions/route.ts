import { type WordDefinition } from "@dictionary/domain";
import { validateWord } from "@dictionary/domain/validation";
import { queryRouteHeaders } from "~/app/utility.js";
import { rpcServer } from "~/main/edge/rpc-server.js";
import { wordDefinitionFinder } from "~/main/home-edge/word-definition-finder.js";

export const preferredRegion = "home";

export const GET = rpcServer.query(
  validateWord,
  // We skip validation because this object is built from scratch by a Wiktionary
  // parser and known to be safe.
  (data) => data as WordDefinition | null,
  (word) => wordDefinitionFinder.find(word),
  {
    headers: queryRouteHeaders,
    path: "/api/definitions",
  },
);
