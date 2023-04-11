import { z } from "zod";
import { authorizationMiddleware, loggingMiddleware } from "./middleware";
import { t } from "./trpc";

export const generateExamples = t.procedure
  .use(loggingMiddleware)
  .use(authorizationMiddleware)
  .input(z.object({ context: z.string(), word: z.string() }))
  .output(z.array(z.string()))
  .query(({ input: { context, word } }) =>
    exampleGenerator.generate(word, context)
  );
