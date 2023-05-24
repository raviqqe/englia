import { query } from "onerpc";
import { z } from "zod";
import { queryRouteHeaders } from "@/app/utilities";
import { similarWordFinder } from "@/main/server";

export const GET = query(
  z.string(),
  z.array(z.string()),
  (word) => similarWordFinder.find(word),
  {
    headers: queryRouteHeaders,
    path: "/api/similar-words",
  }
);
