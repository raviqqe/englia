import { query } from "onerpc";
import { z } from "zod";
import { queryRouteHeaders } from "@/app/utilities.js";
import { wordSuggester } from "@/main/server.js";

export const GET = query(
  z.string(),
  z.array(z.string()),
  (word: string) => wordSuggester.suggest(word),
  {
    headers: queryRouteHeaders,
    path: "/api/suggestions",
  }
);
