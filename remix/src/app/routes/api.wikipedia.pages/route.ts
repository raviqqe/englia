import { type KVNamespace } from "@cloudflare/workers-types";
import { CloudflareBinder } from "@dictionary/application/infrastructure/edge";
import { validateWord } from "@dictionary/domain/validation";
import { type LoaderFunctionArgs } from "@remix-run/server-runtime";
import { valibot } from "onerpc/validation";
import { object, string, nullable } from "valibot";
import { queryRouteHeaders } from "~/app/utility.js";
import { rpcServer } from "~/main/edge/rpc-server.js";
import { wikipediaPageFetcher } from "~/main/home-edge/wikipedia-page-fetcher.js";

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
}: LoaderFunctionArgs): Promise<Response> =>
  new CloudflareBinder(context.cloudflare.env.dictionary as KVNamespace).run(
    () => get(request),
  );
