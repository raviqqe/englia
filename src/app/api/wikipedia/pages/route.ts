import { z } from "valibot";
import { queryRouteHeaders } from "@/app/utility.js";
import { validateWord } from "@/domain/validation.js";
import { rpcServer } from "@/main/edge.js";
import { wikipediaPageFetcher } from "@/main/server.js";

export const GET = rpcServer.query(
  validateWord,
  z.union([z.object({ title: z.string() }), z.null()]),
  (word) => wikipediaPageFetcher.fetch(word),
  {
    headers: queryRouteHeaders,
    path: "/api/wikipedia/pages",
  },
);
