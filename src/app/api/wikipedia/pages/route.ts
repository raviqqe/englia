import { z } from "zod";
import { queryRouteHeaders } from "@/app/utility.js";
import { validateWord } from "@/domain/validation.js";
import { wikipediaPageFetcher } from "@/main/server.js";
import { server } from "../../server.js";

export const GET = server.query(
  validateWord,
  z.union([z.object({ title: z.string() }), z.null()]),
  (word) => wikipediaPageFetcher.fetch(word),
  {
    headers: queryRouteHeaders,
    path: "/api/wikipedia/pages",
  }
);
