import { fetchRequestHandler } from "@trpc/server/adapters/fetch";
import { createContext } from "./context";
import { router } from "./router";
import { defaultRouteHeaders } from "@/app/utilities";

const cacheablePaths = ["getWordVariants", "suggestWords"];

const handle = (request: Request): Promise<Response> =>
  fetchRequestHandler({
    createContext,
    endpoint: "/api/trpc",
    req: request,
    responseMeta: ({ paths, type, errors }) =>
      paths?.every((path) => cacheablePaths.includes(path)) &&
      type === "query" &&
      !errors.length
        ? { headers: defaultRouteHeaders }
        : {},
    router,
  });

export const GET = handle;
export const POST = handle;
