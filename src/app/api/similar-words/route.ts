import { query } from "onerpc";
import { queryRouteHeaders } from "@/app/utilities.js";
import { validateWord, validateWords } from "@/domain/validation.js";
import { similarWordLister } from "@/main/edge.js";

export const runtime = "edge";

export const GET = query(
  validateWord,
  validateWords,
  (word) => similarWordLister.list(word),
  {
    headers: queryRouteHeaders,
    path: "/api/similar-words",
  }
);
