import { queryRouteHeaders } from "@/app/utility.js";
import { validateWord } from "@/domain/validation.js";
import { validateSimpleWordDefinition } from "@/domain.js";
import { rpcServer } from "@/main/edge/rpc-server.js";
import { simpleWordDefinitionFinder } from "@/main/edge/simple-word-definition-finder.js";

export const GET = rpcServer.query(
  validateWord,
  validateSimpleWordDefinition,
  async (word: string) => {
    const definition = await simpleWordDefinitionFinder.find(word);

    // TODO Remove this.
    // eslint-disable-next-line no-console
    console.log({ definition });

    return definition;
  },
  {
    headers: queryRouteHeaders,
    path: "/api/definitions/simple/v2.1",
  },
);
