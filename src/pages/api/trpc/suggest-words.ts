import { z } from "zod";
import { t } from "./trpc";

export const suggestWords = t.procedure
  .input(z.object({ input: z.string() }))
  .output(z.array(z.string()))
  .query(({ ctx: { application }, input: { input } }) =>
    application.wordSuggester.suggest(input)
  );
