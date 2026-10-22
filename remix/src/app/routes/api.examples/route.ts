import {
  descriptionType,
  partOfSpeechType,
  wordType,
} from "@dictionary/domain/validation";
import { valibot } from "onerpc/validation";
import { object, optional, string } from "valibot";
import { limitRate } from "~/app/utility/server.js";
import { queryRouteHeaders } from "~/app/utility.js";
import { cloudflareContext } from "~/context.js";
import { exampleLister } from "~/main/edge/example-lister.js";
import { browserOnlyRpcServer } from "~/main/edge/rpc-server.js";
import type { Route } from "../+types/_index.js";

const get = browserOnlyRpcServer.queryStream(
  valibot(
    object({
      description: optional(descriptionType),
      partOfSpeech: optional(partOfSpeechType),
      word: wordType,
    }),
  ),
  valibot(string()),
  async function* ({
    description,
    partOfSpeech,
    word,
  }: {
    description?: string;
    partOfSpeech?: string;
    word: string;
  }): AsyncIterable<string> {
    if (!word) {
      throw new Error("Word not defined");
    }

    yield* exampleLister.list(word, {
      description,
      partOfSpeech,
    });
  },
  {
    headers: queryRouteHeaders,
    path: "/api/examples",
  },
);

export type Get = typeof get;

export const loader = ({
  context,
  request,
}: Route.LoaderArgs): Promise<Response> =>
  limitRate(context.get(cloudflareContext).env.aiRateLimiter, request, get);
