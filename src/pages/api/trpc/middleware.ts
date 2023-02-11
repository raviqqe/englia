import { TRPCError } from "@trpc/server";
import { t } from "./trpc";

export const authorizationMiddleware = t.middleware(({ ctx, next }) => {
  if (!ctx.userId) {
    throw new TRPCError({ code: "UNAUTHORIZED" });
  }

  return next({ ctx: { ...ctx, userId: ctx.userId } });
});
