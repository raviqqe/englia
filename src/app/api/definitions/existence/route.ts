import { z } from "zod";
import { queryRouteHeaders } from "@/app/utility.js";
import { validateWord } from "@/domain/validation.js";
import { wordExistenceChecker } from "@/main/edge.js";
import { server } from "../../server.js";

export const runtime = "edge";

export const GET = server.query(
  validateWord,
  z.boolean(),
  (word) => wordExistenceChecker.check(word),
  {
    headers: queryRouteHeaders,
    path: "/api/definitions/existence",
  }
);
