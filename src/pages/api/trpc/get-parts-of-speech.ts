import { z } from "zod";
import { authorizationMiddleware, loggingMiddleware } from "./middleware";
import { t } from "./trpc";
import { wordSuggester } from "@/main/server";

export const getWordVariants = t.procedure
  .use(loggingMiddleware)
  .use(authorizationMiddleware)
  .input(z.string())
  .output(z.array(z.string()))
  .query(({ input }) => wordSuggester.suggest(input));
