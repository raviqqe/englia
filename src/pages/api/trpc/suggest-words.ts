import { z } from "zod";
import { loggingMiddleware } from "./middleware.js";
import { t } from "./trpc.js";

export const suggestWords = t.procedure
  .use(loggingMiddleware)
  .input(z.object({ input: z.string() }))
  .output(z.array(z.string()))
  .query(({ ctx: { application }, input: { input } }) =>
    application.wordSuggester.suggest(input)
  );
