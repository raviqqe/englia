import { queryRouteHeaders } from "@/app/utility.js";
import { validateWord } from "@/domain/validation.js";
import { rpcServer } from "@/main/edge.js";
import { serverWiktionaryPageFetcher } from "@/main/server.js";
import { z } from "zod";

export const GET = rpcServer.query(
  validateWord,
  z.union([z.string(), z.null()]),
  (word) => serverWiktionaryPageFetcher.fetch(word),
  {
    headers: queryRouteHeaders,
    path: "/api/wiktionary/pages",
  },
);
