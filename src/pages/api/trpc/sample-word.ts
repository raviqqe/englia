import { z } from "zod";
import { loggingMiddleware } from "./middleware";
import { t } from "./trpc";
import { wordSampler } from "@/main/server/word-sampler";

export const sampleWord = t.procedure
  .use(loggingMiddleware)
  .input(z.void())
  .output(z.string())
  .query(() => wordSampler.sample());
