import {
  type ThesaurusWord,
  normalizeText,
  validateThesaurusWord,
} from "@dictionary/domain";
import { validateWord } from "@dictionary/domain/validation";
import { type LoaderFunctionArgs } from "@remix-run/server-runtime";
import { queryRouteHeaders } from "~/app/utility.js";
import { antonymLister } from "~/main/edge/antonym-lister.js";
import { rpcServer } from "~/main/edge/rpc-server.js";

const get = rpcServer.queryStream(
  validateWord,
  validateThesaurusWord,
  async function* (word: string): AsyncIterable<ThesaurusWord> {
    word = normalizeText(word);

    if (!word) {
      throw new Error("Word not defined");
    }

    yield* antonymLister.list(word);
  },
  {
    headers: queryRouteHeaders,
    path: "/api/antonyms",
  },
);

export type Get = typeof get;

export const loader = ({ request }: LoaderFunctionArgs): Promise<Response> =>
  get(request);
