import { fetchRequestHandler } from "@trpc/server/adapters/fetch";
import { queryRouteHeaders } from "@/app/utilities";

const cacheablePaths = [
  "findSimpleWordDefinition",
  "listWordVariants",
  "suggestWords",
];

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
        ? { headers: queryRouteHeaders }
        : {},
    router: (await import("./router")).router,
  });

export const GET = handle;
export const POST = handle;
