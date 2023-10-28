import { boolean } from "valibot";
import { queryRouteHeaders } from "@/app/utility.js";
import { validateWord } from "@/domain/validation.js";
import { wordExistenceChecker, rpcServer } from "@/main/edge.js";

export const runtime = "edge";

export const GET = rpcServer.query(
  validateWord,
  boolean(),
  (word) => wordExistenceChecker.check(word),
  {
    headers: queryRouteHeaders,
    path: "/api/definitions/existence",
  },
);
