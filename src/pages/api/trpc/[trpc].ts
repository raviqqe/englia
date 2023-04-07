import { createNextApiHandler } from "@trpc/server/adapters/next";
import { createContext } from "./context";
import { router } from "./router";

const week = 7 * 24 * 60 * 60;

export default createNextApiHandler({
  createContext,
  responseMeta: ({ ctx, type, errors }) =>
    !ctx?.userId && type === "query" && !errors.length
      ? {
          headers: {
            // eslint-disable-next-line @typescript-eslint/naming-convention
            "cache-control": `s-maxage=1, stale-while-revalidate=${week}`,
          },
        }
      : {},
  router,
});
