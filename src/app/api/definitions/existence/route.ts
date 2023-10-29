import { boolean } from "valibot";
import { queryRouteHeaders } from "@/app/utility.js";
import { validateWord } from "@/domain/validation.js";
import { rpcServer } from "@/main/edge/rpc-server.js";
import { wordExistenceChecker } from "@/main/edge/word-existence-checker.js";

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
