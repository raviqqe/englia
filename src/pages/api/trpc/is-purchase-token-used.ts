import { z } from "zod";
import { authorizationMiddleware, loggingMiddleware } from "./middleware";
import { t } from "./trpc";
import { subscriptionRepository } from "@/entries/server/subscription-repository";

export const isPurchaseTokenUsed = t.procedure
  .use(loggingMiddleware)
  .use(authorizationMiddleware)
  .input(z.object({ token: z.string() }))
  .output(z.boolean())
  .query(async ({ input: { token } }) => {
    const subscription = await subscriptionRepository.findByToken(token);

    return !!subscription && !subscription.cancelled;
  });
