import { query } from "onerpc";
import { queryRouteHeaders } from "@/app/utilities.js";
import { validateWord, validateWords } from "@/domain/validation.js";
import { wordVariantLister } from "@/main/edge.js";

export const runtime = "edge";

export const GET = query(
  validateWord,
  validateWords,
  (word) => wordVariantLister.list(word),
  {
    headers: queryRouteHeaders,
    path: "/api/variants",
  }
);
