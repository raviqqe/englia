import { createNextApiHandler } from "@trpc/server/adapters/next";
import { createContext } from "./context";
import { router } from "./router";
import { defaultRouteHeaders } from "@/app/utilities";

const cacheablePaths = ["getWordVariants", "suggestWords"];

export default createNextApiHandler({
  createContext,
  responseMeta: ({ paths, type, errors }) =>
    paths?.every((path) => cacheablePaths.includes(path)) &&
    type === "query" &&
    !errors.length
      ? { headers: defaultRouteHeaders }
      : {},
  router,
});
