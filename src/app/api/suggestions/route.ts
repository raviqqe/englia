import { queryRouteHeaders } from "@/app/utility.js";
import configuration from "@/configuration.json";
import { validateWord, validateWords } from "@/domain/validation.js";
import { wordSuggester } from "@/main/edge.js";
import { server } from "../server.js";

export const runtime = "edge";

export const GET = server.query(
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
