import { query } from "onerpc";
import { z } from "zod";
import { queryRouteHeaders } from "@/app/utilities.js";
import { wordVariantLister } from "@/main/edge.js";
import { wordType } from "@/infrastructure/validation.js";

export const runtime = "edge";

export const GET = query(
  wordType,
  z.array(wordType),
  (word) => wordVariantLister.list(word),
  {
    headers: queryRouteHeaders,
    path: "/api/variants",
  }
);
