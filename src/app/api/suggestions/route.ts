import { query } from "onerpc";
import { queryRouteHeaders } from "@/app/utilities.js";
import configuration from "@/configuration.json";
import { validateWord, validateWords } from "@/domain/validation.js";
import { wordSuggester } from "@/main/edge.js";

export const runtime = "edge";

export const GET = query(
  validateWord,
  validateWords,
  (word) =>
    wordSuggester.suggest(
      word.slice(0, configuration.limit.suggestionWordLength)
    ),
  {
    headers: queryRouteHeaders,
    path: "/api/suggestions",
  }
);
