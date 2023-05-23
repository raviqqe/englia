import { z } from "zod";
import { simpleWordDefinitionType } from "@/domain";
import { simpleWordDefinitionFinder } from "@/main/server";
import { query } from "onerpc";
import { queryRouteHeaders } from "@/app/utilities";

export const GET = query(
  z.string(),
  simpleWordDefinitionType,
  (word: string) => simpleWordDefinitionFinder.find(word),
  {
    headers: queryRouteHeaders,
    path: "/api/simple-definitions",
  }
);
