import { query } from "onerpc";
import { z } from "zod";
import { queryRouteHeaders } from "@/app/utilities";
import { simpleWordDefinitionType } from "@/domain";
import { simpleWordDefinitionFinder } from "@/main/server";

export const GET = query(
  z.string(),
  simpleWordDefinitionType,
  (word: string) => simpleWordDefinitionFinder.find(word),
  {
    headers: queryRouteHeaders,
    path: "/api/simple-definitions",
  }
);
