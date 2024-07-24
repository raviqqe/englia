import {
  descriptionType,
  partOfSpeechType,
  wordType,
} from "@dictionary/domain/validation";
import { type LoaderFunctionArgs } from "@remix-run/server-runtime";
import { valibot } from "onerpc/validation";
import { object, optional, string } from "valibot";
import { queryRouteHeaders } from "~/app/utility.js";
import { exampleLister } from "~/main/edge/example-lister.js";
import { rpcServer } from "~/main/edge/rpc-server.js";

const get = rpcServer.queryStream(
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

export const loader = ({ request }: LoaderFunctionArgs): Promise<Response> =>
  get(request);
