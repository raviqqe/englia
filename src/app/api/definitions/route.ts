import { query } from "onerpc";
import { z } from "zod";
import { queryRouteHeaders } from "@/app/utilities.js";
import { type WordDefinition } from "@/domain.js";
import { dictionaryService } from "@/main/server.js";

export const GET = query(
  z.string(),
  // We skip validation because this object is built from scratch by a Wiktionary
  // parser and known to be safe.
  (data) => data as WordDefinition | null,
  (word) => dictionaryService.search(word),
  {
    headers: queryRouteHeaders,
    path: "/api/definitions",
  }
);
