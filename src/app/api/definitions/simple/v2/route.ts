import { queryRouteHeaders } from "@/app/utility.js";
import { validateWord } from "@/domain/validation.js";
import { validateSimpleWordDefinition } from "@/domain.js";
import { rpcServer } from "@/main/edge/rpc-server.js";
import { simpleWordDefinitionFinder } from "@/main/edge/simple-word-definition-finder.js";

export const runtime = "experimental-edge";

export const GET = rpcServer.query(
  validateWord,
  validateSimpleWordDefinition,
  (word: string) => simpleWordDefinitionFinder.find(word),
  {
    headers: queryRouteHeaders,
    path: "/api/definitions/simple/v2",
  },
);
