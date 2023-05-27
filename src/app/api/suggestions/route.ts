import { query } from "onerpc";
import { z } from "zod";
import { queryRouteHeaders } from "@/app/utilities.js";
import { wordSuggester } from "@/main/edge.js";
import configuration from "@/configuration.json";
import { wordType } from "@/infrastructure/validation.js";

export const runtime = "edge";

export const GET = query(
  wordType,
  z.array(wordType),
  (word: string) =>
    wordSuggester.suggest(
      word.slice(0, configuration.limit.suggestionWordLength)
    ),
  {
    headers: queryRouteHeaders,
    path: "/api/suggestions",
  }
);
