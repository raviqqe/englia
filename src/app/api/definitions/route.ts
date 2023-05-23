import { query } from "onerpc";
import { z } from "zod";
import { queryRouteHeaders } from "@/app/utilities";
import { type WordDefinition } from "@/domain";
import { dictionaryService } from "@/main/server";

export const GET = query(
  z.string(),
  // TODO
  (data) => data as WordDefinition | null,
  (word) => dictionaryService.search(word),
  {
    headers: queryRouteHeaders,
    path: "/api/definitions",
  }
);
