import { queryRouteHeaders } from "@/app/utility.js";
import configuration from "@/configuration.json";
import { validateWord, validateWords } from "@/domain/validation.js";
import { rpcServer } from "@/main/edge/rpc-server.js";
import { wordSuggester } from "@/main/edge/word-suggester.js";

export const runtime = "experimental-edge";

export const GET = rpcServer.query(
  validateWord,
  validateWords,
  (word) =>
    wordSuggester.suggest(
      word.slice(0, configuration.limit.suggestionWordLength),
    ),
  {
    headers: queryRouteHeaders,
    path: "/api/suggestions",
  },
);
