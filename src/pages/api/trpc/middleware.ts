import { t } from "./trpc";

export const authorizationMiddleware = t.middleware(({ ctx, next }) => {
  if (!ctx.userId) {
    throw new Error("Unauthorized");
  }

  return next({ ctx: { ...ctx, userId: ctx.userId } });
});
