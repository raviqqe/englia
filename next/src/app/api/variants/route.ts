import { queryRouteHeaders } from "@/app/utility.js";
import { validateWord, validateWords } from "@dictionary/domain/validation";
import { rpcServer } from "@/main/edge/rpc-server.js";
import { wordVariantLister } from "@/main/edge/word-variant-lister.js";

export const GET = rpcServer.query(
  validateWord,
  validateWords,
  (word) => wordVariantLister.list(word),
  {
    headers: queryRouteHeaders,
    path: "/api/variants",
  },
);
