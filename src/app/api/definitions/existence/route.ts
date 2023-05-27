import { query } from "onerpc";
import { z } from "zod";
import { queryRouteHeaders } from "@/app/utilities.js";
import { serverApiClient } from "@/main/edge.js";

export const runtime = "edge";

export const GET = query(
  z.string(),
  z.boolean(),
  (word: string) => !!serverApiClient.findWordDefinition(word),
  {
    headers: queryRouteHeaders,
    path: "/api/definitions/existence",
  }
);
