import { type KVNamespace } from "@cloudflare/workers-types";
import { CloudflareBinder } from "@dictionary/application/infrastructure/edge";
import { validateWord } from "@dictionary/domain/validation";
import { valibot } from "onerpc/validation";
import { nullable, object, string } from "valibot";
import { type Route } from "./+types/route.js";
import { type CloudflareContext, queryRouteHeaders } from "~/app/utility.js";
import { rpcServer } from "~/main/edge/rpc-server.js";
import { wikipediaPageFetcher } from "~/main/edge/wikipedia-page-fetcher.js";

export const preferredRegion = "home";

const get = rpcServer.query(
  validateWord,
  valibot(nullable(object({ title: string() }))),
  (word) => wikipediaPageFetcher.fetch(word),
  {
    headers: queryRouteHeaders,
    path: "/api/wikipedia/pages",
  },
);

export type Get = typeof get;

export const loader = ({
  context,
  request,
}: Route.LoaderArgs): Promise<Response> =>
  new CloudflareBinder(
    (context.cloudflare as CloudflareContext).env.kv as KVNamespace,
  ).run(() => get(request));
