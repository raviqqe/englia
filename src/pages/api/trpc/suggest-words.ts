import { z } from "zod";
import { loggingMiddleware } from "./middleware";
import { t } from "./trpc";
import { wordSuggester } from "@/entries/server/word-suggester";

export const suggestWords = t.procedure
  .use(loggingMiddleware)
  .input(z.void())
  .output(z.string())
  .query(() => wordSuggester.suggest(input));
