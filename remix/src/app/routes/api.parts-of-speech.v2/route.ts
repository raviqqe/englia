import { validateWord } from "@dictionary/domain/validation";
import { type LoaderFunctionArgs } from "@remix-run/server-runtime";
import { valibot } from "onerpc/validation";
import { array, nullable, string } from "valibot";
import { queryRouteHeaders } from "~/app/utility.js";
import { partOfSpeechLister } from "~/main/edge/part-of-speech-lister.js";
import { rpcServer } from "~/main/edge/rpc-server.js";

const get = rpcServer.query(
  validateWord,
  valibot(nullable(array(string()))),
  (word) => partOfSpeechLister.list(word),
  {
    headers: queryRouteHeaders,
    path: "/api/parts-of-speech/v2",
  },
);

export type Get = typeof get;

export const loader = ({ request }: LoaderFunctionArgs): Promise<Response> =>
  get(request);
