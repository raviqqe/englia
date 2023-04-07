import { createNextApiHandler } from "@trpc/server/adapters/next";
import { createContext } from "./context";
import { router } from "./router";

const week = 7 * 24 * 60 * 60;

export default createNextApiHandler({
  createContext,
  router,
  responseMeta: ({ ctx, paths, type, errors }) => {
    // assuming you have all your public routes with the keyword `public` in them
    const allPublic = paths && paths.every((path) => path.includes("public"));
    // checking that no procedures errored
    const allOk = errors.length === 0;
    // checking we're doing a query request
    const isQuery = type === "query";
    if (!ctx?.userId && allPublic && allOk && isQuery) {
      // cache request for 1 day + revalidate once every second
      return {
        headers: {
          "cache-control": `s-maxage=1, stale-while-revalidate=${week}`,
        },
      };
    }
    return {};
  },
});
