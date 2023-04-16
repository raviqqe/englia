import { createNextApiHandler } from "@trpc/server/adapters/next";
import { createContext } from "./context";
import { router } from "./router";

const week = 7 * 24 * 60 * 60;
const cacheablePaths = ["getWordVariants", "suggestWords"];

export default createNextApiHandler({
  createContext,
  responseMeta: ({ paths, type, errors }) => {
    return paths?.every((path) => cacheablePaths.includes(path)) &&
      type === "query" &&
      !errors.length
      ? {
          headers: {
            // eslint-disable-next-line @typescript-eslint/naming-convention
            "cache-control": `s-maxage=1, stale-while-revalidate=${week}`,
          },
        }
      : {};
  },
  router,
});
