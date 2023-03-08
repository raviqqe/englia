import { z } from "zod";
import { loggingMiddleware } from "./middleware";
import { t } from "./trpc";
import { wordSampler } from "@/entries/server/word-sampler";

export const suggestWords = t.procedure
  .use(loggingMiddleware)
  .input(z.void())
  .output(z.string())
  .query(() => wordSampler.sample());
