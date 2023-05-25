import { query } from "onerpc";
import { z } from "zod";
import { queryRouteHeaders } from "@/app/utilities.js";
import { simpleWordDefinitionType } from "@/domain.js";
import { simpleWordDefinitionFinder } from "@/main/edge.js";

export const runtime = "edge";

export const GET = query(
  z.string(),
  simpleWordDefinitionType,
  (word: string) => simpleWordDefinitionFinder.find(word),
  {
    headers: queryRouteHeaders,
    path: "/api/definitions/simple",
  }
);
