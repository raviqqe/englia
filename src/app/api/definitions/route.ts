import { query } from "onerpc";
import { z } from "zod";
import { type WordDefinition } from "@/domain";
import { dictionaryService } from "@/main/server";
import { queryRouteHeaders } from "@/app/utilities";

export const GET = query(
  z.string(),
  // TODO
  (data) => data as WordDefinition,
  async (word): Promise<WordDefinition | null> =>
    dictionaryService.search(word),
  {
    headers: queryRouteHeaders,
    path: "/api/definitions",
  }
);
