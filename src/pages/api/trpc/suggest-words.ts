import { z } from "zod";
import { loggingMiddleware } from "./middleware";
import { t } from "./trpc";
import { wordSuggester } from "@/main/server";

export const suggestWords = t.procedure
  .use(loggingMiddleware)
  .input(z.string())
  .output(z.array(z.string()))
  .query(({ input }) => wordSuggester.suggest(input));
