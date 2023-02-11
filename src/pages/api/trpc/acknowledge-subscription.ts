import { z } from "zod";
import { authorizationMiddleware } from "./middleware";
import { t } from "./trpc";

export const acknowledgeSubscription = t.procedure
  .use(authorizationMiddleware)
  .input(z.object({ token: z.string() }))
  .output(z.unknown())
  .mutation(({ ctx: { application }, input: { token } }) =>
    application.googlePlayPurchaseManager.acknowledgeSubscription(token)
  );
