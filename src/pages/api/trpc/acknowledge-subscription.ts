import { z } from "zod";
import { authorizationMiddleware, loggingMiddleware } from "./middleware.js";
import { t } from "./trpc.js";

export const acknowledgeSubscription = t.procedure
  .use(loggingMiddleware)
  .use(authorizationMiddleware)
  .input(z.object({ token: z.string() }))
  .output(z.void())
  .mutation(({ ctx: { application }, input: { token } }) =>
    application.googlePlayPurchaseManager.acknowledgeSubscription(token)
  );
