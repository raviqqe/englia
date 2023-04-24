import { z } from "zod";
import { loggingMiddleware } from "./middleware.js";
import { t } from "./trpc.js";
import { wordSuggester } from "@/main/server.js";

export const suggestWords = t.procedure
  .use(loggingMiddleware)
  .input(z.string())
  .output(z.array(z.string()))
  .query(({ input }) => wordSuggester.suggest(input));
