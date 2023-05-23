import { query } from "onerpc";
import { z } from "zod";
import { queryRouteHeaders } from "@/app/utilities";
import { wikipediaPageFetcher } from "@/main/server";

export const GET = query(
  z.string(),
  z.object({ title: z.string() }),
  (word) => wikipediaPageFetcher.fetch(word),
  {
    headers: queryRouteHeaders,
    path: "/api/wikipedia/pages",
  }
);
