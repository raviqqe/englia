import { queryRouteHeaders } from "@/app/utility.js";
import { validateWord } from "@/domain/validation.js";
import { validateSimpleWordDefinition } from "@/domain.js";
import { simpleWordDefinitionFinder } from "@/main/edge.js";
import { server } from "../../server.js";

export const runtime = "edge";

export const GET = server.query(
  validateWord,
  validateSimpleWordDefinition,
  (word: string) => simpleWordDefinitionFinder.find(word),
  {
    headers: queryRouteHeaders,
    path: "/api/definitions/simple",
  }
);
