// eslint-disable-next-line import/extensions
import { createNextApiHandler } from "@trpc/server/adapters/next";
import { createContext } from "./context.js";
import { router } from "./router.js";
import { defaultRouteHeaders } from "@/app/utilities.js";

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
