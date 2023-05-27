import { query } from "onerpc";
import { queryRouteHeaders } from "@/app/utilities.js";
import { validateWord } from "@/domain/validation.js";
import { validateSimpleWordDefinition } from "@/domain.js";
import { simpleWordDefinitionFinder } from "@/main/edge.js";

export const runtime = "edge";

export const GET = query(
  validateWord,
  validateSimpleWordDefinition,
  (word: string) => simpleWordDefinitionFinder.find(word),
  {
    headers: queryRouteHeaders,
    path: "/api/definitions/simple",
  }
);
