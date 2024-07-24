import { wordType } from "@dictionary/domain/validation";
import { type LoaderFunctionArgs } from "@remix-run/server-runtime";
import { valibot } from "onerpc/validation";
import { array, object, optional, string } from "valibot";
import { queryRouteHeaders } from "~/app/utility.js";
import { rpcServer } from "~/main/edge/rpc-server.js";
import { wordDescriptionLister } from "~/main/edge/word-description-lister.js";

const get = rpcServer.query(
  valibot(
    object({
      partOfSpeech: optional(wordType),
      word: wordType,
    }),
  ),
  valibot(array(string())),
  ({ partOfSpeech, word }) =>
    wordDescriptionLister.list(word, { partOfSpeech }),
  {
    headers: queryRouteHeaders,
    path: "/api/descriptions",
  },
);

export type Get = typeof get;

export const loader = ({ request }: LoaderFunctionArgs): Promise<Response> =>
  get(request);
