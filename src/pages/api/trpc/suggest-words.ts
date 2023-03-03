import { z } from "zod";
import { loggingMiddleware } from "./middleware";
import { t } from "./trpc";

export const suggestWords = t.procedure
  .use(loggingMiddleware)
  .input(z.object({ input: z.string() }))
  .output(z.array(z.string()))
  .query(({ ctx: { application }, input: { input } }) =>
    application.wordSuggester.suggest(input)
  );
