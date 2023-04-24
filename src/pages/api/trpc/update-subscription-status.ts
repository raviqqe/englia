import { z } from "zod";
import { authorizationMiddleware, loggingMiddleware } from "./middleware.js";
import { t } from "./trpc.js";
import {
  googlePlayPurchaseManager,
  subscriptionRepository,
  userRepository,
} from "@/main/server.js";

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
