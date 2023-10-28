import { queryRouteHeaders } from "@/app/utility.js";
import { validateWord, validateWords } from "@/domain/validation.js";
import { wordVariantLister } from "@/main/edge.js";
import { rpcServer } from "@/main/edge/rpc-server.js";

export const runtime = "edge";

export const GET = rpcServer.query(
  validateWord,
  validateWords,
  (word) => wordVariantLister.list(word),
  {
    headers: queryRouteHeaders,
    path: "/api/variants",
  },
);
