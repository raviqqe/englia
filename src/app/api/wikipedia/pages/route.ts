import { query } from "onerpc";
import { z } from "zod";
import { queryRouteHeaders } from "@/app/utilities.js";
import { validateWord } from "@/domain/validation.js";
import { wikipediaPageFetcher } from "@/main/server.js";

export const GET = query(
  validateWord,
  z.union([z.object({ title: z.string() }), z.null()]),
  (word) => wikipediaPageFetcher.fetch(word),
  {
    headers: queryRouteHeaders,
    path: "/api/wikipedia/pages",
  }
);
