import { authorizationMiddleware } from "./middleware";
import { t } from "./trpc";
import { z } from "zod";

export const acknowledgeSubscription = t.procedure
  .use(authorizationMiddleware)
  .input(z.object({ token: z.string() }))
  .output(z.null())
  .mutation(async ({ ctx: { application }, input: { token } }) => {
    await application.googlePlayPurchaseManager.acknowledgeSubscription(token);

    return null;
  });
