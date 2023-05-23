import { z } from "zod";
import { wordSuggester } from "@/main/server";
import { query } from "onerpc";
import { queryRouteHeaders } from "@/app/utilities";

export const GET = query(
  z.string(),
  z.array(z.string()),
  (word: string) => wordSuggester.suggest(word),
  {
    headers: queryRouteHeaders,
    path: "/api/suggestions",
  }
);
