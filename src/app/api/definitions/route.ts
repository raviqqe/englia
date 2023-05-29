import { queryRouteHeaders } from "@/app/utility.js";
import { validateWord } from "@/domain/validation.js";
import { type WordDefinition } from "@/domain.js";
import { dictionaryService } from "@/main/server.js";
import { server } from "../server.js";

export const GET = server.query(
  validateWord,
  // We skip validation because this object is built from scratch by a Wiktionary
  // parser and known to be safe.
  (data) => data as WordDefinition | null,
  (word) => dictionaryService.search(word),
  {
    headers: queryRouteHeaders,
    path: "/api/definitions",
  }
);
