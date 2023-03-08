import { z } from "zod";
import { loggingMiddleware } from "./middleware";
import { t } from "./trpc";
import { wordSuggester } from "@/entries/server/word-suggester";

export const suggestWords = t.procedure
  .use(loggingMiddleware)
  .input(z.object({ input: z.string() }))
  .output(z.array(z.string()))
  .query(({ input: { input } }) => wordSuggester.suggest(input));
