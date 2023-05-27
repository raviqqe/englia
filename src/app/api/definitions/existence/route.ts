import { query } from "onerpc";
import { z } from "zod";
import { queryRouteHeaders } from "@/app/utilities.js";
import { wordExistenceChecker } from "@/main/edge.js";
import { wordType } from "@/infrastructure/validation.js";

export const runtime = "edge";

export const GET = query(
  wordType,
  z.boolean(),
  (word) => wordExistenceChecker.check(word),
  {
    headers: queryRouteHeaders,
    path: "/api/definitions/existence",
  }
);
