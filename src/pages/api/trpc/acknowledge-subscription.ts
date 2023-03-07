import { z } from "zod";
import { authorizationMiddleware, loggingMiddleware } from "./middleware";
import { t } from "./trpc";
import { googlePlayPurchaseManager } from "@/entries/server/google-play-purchase-manager";

export const acknowledgeSubscription = t.procedure
  .use(loggingMiddleware)
  .use(authorizationMiddleware)
  .input(z.object({ token: z.string() }))
  .output(z.void())
  .mutation(({ input: { token } }) =>
    googlePlayPurchaseManager.acknowledgeSubscription(token)
  );
