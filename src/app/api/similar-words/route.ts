import { queryRouteHeaders } from "@/app/utility.js";
import { validateWord, validateWords } from "@/domain/validation.js";
import { similarWordLister } from "@/main/edge.js";
import { server } from "../server.js";

export const runtime = "edge";

export const GET = server.query(
  validateWord,
  validateWords,
  (word) => similarWordLister.list(word),
  {
    headers: queryRouteHeaders,
    path: "/api/similar-words",
  }
);
