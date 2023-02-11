import { z } from "zod";
import { t } from "./trpc";

export const wordSuggestions = t.procedure
  .input(z.object({ input: z.string() }))
  .output(z.array(z.string()))
  .query(({ ctx: { application }, input: { input } }) =>
    application.wordSuggester.suggest(input)
  );
