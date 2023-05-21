import { z } from "zod";
import { authorizationMiddleware, loggingMiddleware } from "./middleware";
import { t } from "./trpc";
import { wordVariantLister } from "@/main/server";

export const listWordVariants = t.procedure
  .use(loggingMiddleware)
  .use(authorizationMiddleware)
  .input(z.string())
  .output(z.array(z.string()))
  .query(({ input }) => wordVariantLister.list(input));
