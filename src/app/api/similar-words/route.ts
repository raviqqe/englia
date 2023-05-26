import { query } from "onerpc";
import { z } from "zod";
import { queryRouteHeaders } from "@/app/utilities.js";
import { similarWordLister } from "@/main/edge.js";

export const runtime = "edge";

export const GET = query(
  z.string(),
  z.array(z.string()),
  (word) => similarWordLister.list(word),
  {
    headers: queryRouteHeaders,
    path: "/api/similar-words",
  }
);
