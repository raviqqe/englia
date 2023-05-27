import { query } from "onerpc";
import { queryRouteHeaders } from "@/app/utilities.js";
import { simpleWordDefinitionType } from "@/domain.js";
import { wordType } from "@/infrastructure/validation.js";
import { simpleWordDefinitionFinder } from "@/main/edge.js";

export const runtime = "edge";

export const GET = query(
  wordType,
  simpleWordDefinitionType,
  (word: string) => simpleWordDefinitionFinder.find(word),
  {
    headers: queryRouteHeaders,
    path: "/api/definitions/simple",
  }
);
