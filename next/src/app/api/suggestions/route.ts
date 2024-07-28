import * as configuration from "@dictionary/application/configuration";
import { validateWord, validateWords } from "@dictionary/domain/validation";
import { queryRouteHeaders } from "@/app/utility.js";
import { rpcServer } from "@/main/edge/rpc-server.js";
import { wordSuggester } from "@/main/edge/word-suggester.js";

export const GET = rpcServer.query(
  validateWord,
  validateWords,
  (word) =>
    wordSuggester.suggest(
      word.slice(0, configuration.wordSuggestion.limit.wordLength),
    ),
  {
    headers: queryRouteHeaders,
    path: "/api/suggestions",
  },
);
