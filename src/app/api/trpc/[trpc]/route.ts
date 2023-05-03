import { fetchRequestHandler } from "@trpc/server/adapters/fetch";
import { defaultRouteHeaders } from "@/app/utilities";

const cacheablePaths = ["getWordVariants", "suggestWords"];

// TODO Make dynamic imports static.
const handle = async (request: Request): Promise<Response> =>
  fetchRequestHandler({
    createContext: (await import("./context")).createContext,
    endpoint: "/api/trpc",
    req: request,
    responseMeta: ({ paths, type, errors }) =>
      paths?.every((path) => cacheablePaths.includes(path)) &&
      type === "query" &&
      !errors.length
        ? { headers: defaultRouteHeaders }
        : {},
    router: (await import("./router")).router,
  });

export const GET = handle;
export const POST = handle;
