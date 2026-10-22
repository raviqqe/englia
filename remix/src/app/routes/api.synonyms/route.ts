import {
  normalizeText,
  type ThesaurusWord,
  validateThesaurusWord,
} from "@dictionary/domain";
import { validateWord } from "@dictionary/domain/validation";
import { limitRate } from "~/app/utility/server.js";
import { queryRouteHeaders } from "~/app/utility.js";
import { cloudflareContext } from "~/context.js";
import { browserOnlyRpcServer } from "~/main/edge/rpc-server.js";
import { synonymLister } from "~/main/edge/synonym-lister.js";
import type { Route } from "../+types/_index.js";

const get = browserOnlyRpcServer.queryStream(
  validateWord,
  validateThesaurusWord,
  async function* (word: string): AsyncIterable<ThesaurusWord> {
    word = normalizeText(word);

    if (!word) {
      throw new Error("Word not defined");
    }

    yield* synonymLister.list(word);
  },
  {
    headers: queryRouteHeaders,
    path: "/api/synonyms",
  },
);

export type Get = typeof get;

export const loader = ({
  context,
  request,
}: Route.LoaderArgs): Promise<Response> =>
  limitRate(context.get(cloudflareContext).env.aiRateLimiter, request, get);
