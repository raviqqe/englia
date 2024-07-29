import { KVNamespace } from "@cloudflare/workers-types";
import { CloudflareKvBindingCache } from "@dictionary/application/infrastructure/node";
import { type WordDefinition } from "@dictionary/domain";
import { validateWord } from "@dictionary/domain/validation";
import { type LoaderFunctionArgs } from "@remix-run/cloudflare";
import { queryRouteHeaders } from "~/app/utility.js";
import { rpcServer } from "~/main/edge/rpc-server.js";
import { wordDefinitionFinder } from "~/main/home-edge/word-definition-finder.js";

export const preferredRegion = "home";

const get = rpcServer.query(
  validateWord,
  // We skip validation because this object is built from scratch by a Wiktionary
  // parser and known to be safe.
  (data) => data as WordDefinition | null,
  (word) => wordDefinitionFinder.find(word),
  {
    headers: queryRouteHeaders,
    path: "/api/definitions",
  },
);

export type Get = typeof get;

export const loader = ({
  context,
  request,
}: LoaderFunctionArgs): Promise<Response> =>
  CloudflareKvBindingCache.storage.run(
    // TODO Remove this conversion?
    context.cloudflare.env.dictionary as KVNamespace<string>,
    () => get(request),
  );
