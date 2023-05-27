import { query } from "onerpc";
import { queryRouteHeaders } from "@/app/utilities.js";
import { validateWord } from "@/domain/validation.js";
import { type WordDefinition } from "@/domain.js";
import { dictionaryService } from "@/main/server.js";

export const GET = query(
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
