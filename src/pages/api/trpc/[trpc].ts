import { createNextApiHandler } from "@trpc/server/adapters/next";
import { createContext } from "./context";
import { router } from "./router";

const week = 7 * 24 * 60 * 60;

export default createNextApiHandler({
  createContext,
  router,
  responseMeta: ({ ctx, type, errors }) => {
    return !ctx?.userId && !errors.length && type === "query"
      ? {
          headers: {
            "cache-control": `s-maxage=1, stale-while-revalidate=${week}`,
          },
        }
      : {};
  },
});
