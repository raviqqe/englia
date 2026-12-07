import configuration from "@dictionary/application/configuration";
import { validateWord, validateWords } from "@dictionary/domain/validation";
import type { LoaderFunctionArgs } from "react-router";
import { queryRouteHeaders } from "~/app/utility.js";
import { browserOnlyRpcServer } from "~/main/edge/rpc-server.js";
import { wordSuggester } from "~/main/edge/word-suggester.js";

const get = browserOnlyRpcServer.query(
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

export type Get = typeof get;

export const loader = ({ request }: LoaderFunctionArgs): Promise<Response> =>
  get(request);
