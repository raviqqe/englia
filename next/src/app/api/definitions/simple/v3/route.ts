import { queryRouteHeaders } from "@/app/utility.js";
import { validateWord } from "@dictionary/domain/validation";
import { validateSimpleWordDefinition } from "@dictionary/domain";
import { rpcServer } from "@/main/edge/rpc-server.js";
import { simpleWordDefinitionFinder } from "@/main/edge/simple-word-definition-finder.js";

export const GET = rpcServer.query(
  validateWord,
  validateSimpleWordDefinition,
  (word: string) => simpleWordDefinitionFinder.find(word),
  {
    headers: queryRouteHeaders,
    path: "/api/definitions/simple/v3",
  },
);
