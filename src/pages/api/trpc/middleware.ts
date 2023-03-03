import { TRPCError } from "@trpc/server";
import { t } from "./trpc.js";

export const authorizationMiddleware = t.middleware(({ ctx, next }) => {
  if (!ctx.userId) {
    throw new TRPCError({ code: "UNAUTHORIZED" });
  }

  return next({ ctx: { ...ctx, userId: ctx.userId } });
});

export const loggingMiddleware = t.middleware(async ({ path, type, next }) => {
  const time = Date.now();
  const result = await next();

  // eslint-disable-next-line no-console
  console.log({
    duration: Date.now() - time,
    ok: result.ok,
    path,
    type,
  });

  return result;
});
