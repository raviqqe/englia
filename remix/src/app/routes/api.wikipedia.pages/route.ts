import { CloudflareBinder } from "@dictionary/application/infrastructure/edge";
import { validateWord } from "@dictionary/domain/validation";
import { valibot } from "onerpc/validation";
import { nullable, object, string } from "valibot";
import { type Route } from "../+types/_index.js";
import { queryRouteHeaders } from "~/app/utility.js";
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
  // eslint-disable-next-line @typescript-eslint/no-unsafe-argument, @typescript-eslint/no-unsafe-member-access
  new CloudflareBinder(context.cloudflare.env.kv).run(() => get(request));
