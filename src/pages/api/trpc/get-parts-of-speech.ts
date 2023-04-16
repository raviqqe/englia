import { z } from "zod";
import { authorizationMiddleware, loggingMiddleware } from "./middleware";
import { t } from "./trpc";
import { wordSuggester } from "@/main/server";

export const getPartsOfSpeech = t.procedure
  .use(loggingMiddleware)
  .use(authorizationMiddleware)
  .input(z.object({ input: z.string() }))
  .output(z.array(z.string()))
  .query(({ input: { input } }) => wordSuggester.suggest(input));
