import { z } from "zod";
import { authorizationMiddleware, loggingMiddleware } from "./middleware.js";
import { t } from "./trpc.js";
import { wordVariantLister } from "@/main/server.js";

export const getWordVariants = t.procedure
  .use(loggingMiddleware)
  .use(authorizationMiddleware)
  .input(z.string())
  .output(z.array(z.string()))
  .query(({ input }) => wordVariantLister.list(input));
