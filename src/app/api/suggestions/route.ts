import { query } from "onerpc";
import { z } from "zod";
import { queryRouteHeaders } from "@/app/utilities.js";
import { wordSuggester } from "@/main/edge.js";
import configuration from "@/configuration.json";

export const runtime = "edge";

export const GET = query(
  z.string().max(configuration.limit.suggestionWordLength),
  z.array(z.string()),
  (word: string) => wordSuggester.suggest(word),
  {
    headers: queryRouteHeaders,
    path: "/api/suggestions",
  }
);
