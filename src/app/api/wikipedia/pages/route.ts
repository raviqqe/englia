import { query } from "onerpc";
import { z } from "zod";
import { queryRouteHeaders } from "@/app/utilities";
import { wikipediaPageFetcher } from "@/main/server";

export const GET = query(
  z.string(),
  z.union([z.object({ title: z.string() }), z.null()]),
  (word) => wikipediaPageFetcher.fetch(word),
  {
    headers: queryRouteHeaders,
    path: "/api/wikipedia/pages",
  }
);
