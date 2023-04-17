import { createNextApiHandler } from "@trpc/server/adapters/next";
import { createContext } from "./context";
import { router } from "./router";

const age = 60;
const expiry = 7 * 24 * 60 * 60;
const cacheablePaths = ["getWordVariants", "suggestWords"];

export default createNextApiHandler({
  createContext,
  responseMeta: ({ paths, type, errors }) =>
    paths?.every((path) => cacheablePaths.includes(path)) &&
    type === "query" &&
    !errors.length
      ? {
          headers: {
            // eslint-disable-next-line @typescript-eslint/naming-convention
            "cache-control": [
              `max-age=${age}`,
              `s-maxage=${age}`,
              `stale-while-revalidate=${expiry}`,
            ].join(", "),
          },
        }
      : {},
  router,
});
