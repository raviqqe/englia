import { simpleWordDefinitionType } from "@dictionary/domain";
import { validateWord } from "@dictionary/domain/validation";
import { valibot } from "onerpc/validation";
import type { LoaderFunctionArgs } from "react-router";
import { nullable } from "valibot";
import { queryRouteHeaders } from "~/app/utility.js";
import { rpcServer } from "~/main/edge/rpc-server.js";
import { simpleWordDefinitionFinder } from "~/main/edge/simple-word-definition-finder.js";

const get = rpcServer.query(
  validateWord,
  valibot(nullable(simpleWordDefinitionType)),
  (word: string) => simpleWordDefinitionFinder.find(word),
  {
    headers: queryRouteHeaders,
    path: "/api/definitions/simple/v3",
  },
);

export type Get = typeof get;

export const loader = ({ request }: LoaderFunctionArgs): Promise<Response> =>
  get(request);
