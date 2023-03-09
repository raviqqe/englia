import { z } from "zod";
import { authorizationMiddleware, loggingMiddleware } from "./middleware";
import { t } from "./trpc";
import { googlePlayPurchaseManager } from "@/main/server/google-play-purchase-manager";
import { subscriptionRepository } from "@/main/server/subscription-repository";
import { userRepository } from "@/main/server/user-repository";

export const updateSubscriptionStatus = t.procedure
  .use(loggingMiddleware)
  .use(authorizationMiddleware)
  .input(z.void())
  .output(z.void())
  .mutation(async ({ ctx: { userId } }) => {
    const subscription = await subscriptionRepository.findByUserId(userId);

    if (!subscription) {
      return;
    }

    const subscribed = await googlePlayPurchaseManager.getSubscriptionStatus(
      subscription.token
    );

    await subscriptionRepository.update(subscription.token, {
      cancelled: !subscribed,
    });
    await userRepository.update(userId, { subscribed });
  });
