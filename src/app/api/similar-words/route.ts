import { queryRouteHeaders } from "@/app/utility.js";
import { validateWord, validateWords } from "@/domain/validation.js";
import { similarWordLister } from "@/main/edge/similar-word-lister.js";
import { rpcServer } from "@/main/edge/rpc-server.js";

export const runtime = "edge";

export const GET = rpcServer.query(
  validateWord,
  validateWords,
  (word) => similarWordLister.list(word),
  {
    headers: queryRouteHeaders,
    path: "/api/similar-words",
  },
);
