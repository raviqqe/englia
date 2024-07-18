import { validateWord } from "@dictionary/domain/validation";
import { valibot } from "onerpc/validation";
import { object, string, nullable } from "valibot";
import { queryRouteHeaders } from "~/app/utility.js";
import { rpcServer } from "~/main/edge/rpc-server.js";
import { wikipediaPageFetcher } from "~/main/home-edge/wikipedia-page-fetcher.js";

export const preferredRegion = "home";

export const GET = rpcServer.query(
  validateWord,
  valibot(nullable(object({ title: string() }))),
  (word) => wikipediaPageFetcher.fetch(word),
  {
    headers: queryRouteHeaders,
    path: "/api/wikipedia/pages",
  },
);
