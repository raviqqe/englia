import { validateWord, validateWords } from "@dictionary/domain/validation";
import { type LoaderFunctionArgs } from "@remix-run/server-runtime";
import { queryRouteHeaders } from "~/app/utility.js";
import { rpcServer } from "~/main/edge/rpc-server.js";
import { wordVariantLister } from "~/main/edge/word-variant-lister.js";

const get = rpcServer.query(
  validateWord,
  validateWords,
  (word) => wordVariantLister.list(word),
  {
    headers: queryRouteHeaders,
    path: "/api/variants",
  },
);

export type Get = typeof get;

export const loader = ({ request }: LoaderFunctionArgs): Promise<Response> =>
  get(request);
