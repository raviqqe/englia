import { queryRouteHeaders } from "@/app/utility.js";
import { validateWord } from "@/domain/validation.js";
import { type WordDefinition } from "@/domain.js";
import { rpcServer } from "@/main/edge.js";
import { wordDefinitionFinder } from "@/main/edge.js";

export const runtime = "edge";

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
