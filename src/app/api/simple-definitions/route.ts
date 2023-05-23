import { z } from "zod";
import { simpleWordDefinitionType } from "@/domain";
import { simpleWordDefinitionFinder } from "@/main/server";
import { query } from "onerpc";

export const GET = query(
  z.string(),
  simpleWordDefinitionType,
  (word: string) => simpleWordDefinitionFinder.find(word),
  { path: "/api/simple-definitions" }
);
