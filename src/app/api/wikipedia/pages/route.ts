import { object, string, union, nullType } from "valibot";
import { queryRouteHeaders } from "@/app/utility.js";
import { validateWord } from "@/domain/validation.js";
import { rpcServer } from "@/main/edge/rpc-server.js";
import { wikipediaPageFetcher } from "@/main/home-edge/wikipedia-page-fetcher.js";

export const runtime = "edge";

export const preferredRegion = "home";

export const GET = rpcServer.query(
  validateWord,
  union([object({ title: string() }), nullType()]),
  (word) => wikipediaPageFetcher.fetch(word),
  {
    headers: queryRouteHeaders,
    path: "/api/wikipedia/pages",
  },
);
