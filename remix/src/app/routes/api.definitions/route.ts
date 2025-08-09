import { CloudflareBinder } from "@dictionary/application/infrastructure/edge";
import { type WordDefinition } from "@dictionary/domain";
import { validateWord } from "@dictionary/domain/validation";
import { type Route } from "../+types/_index.js";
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
}: Route.LoaderArgs): Promise<Response> =>
  // eslint-disable-next-line @typescript-eslint/no-unsafe-argument, @typescript-eslint/no-unsafe-member-access
  new CloudflareBinder(context.cloudflare.env.kv).run(() => get(request));
