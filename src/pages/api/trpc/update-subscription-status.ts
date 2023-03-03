import { z } from "zod";
import { authorizationMiddleware, loggingMiddleware } from "./middleware.js";
import { t } from "./trpc.js";

export const updateSubscriptionStatus = t.procedure
  .use(loggingMiddleware)
  .use(authorizationMiddleware)
  .input(z.void())
  .output(z.void())
  .mutation(async ({ ctx: { application, userId } }) => {
    const subscription = await application.subscriptionRepository.findByUserId(
      userId
    );

    if (!subscription) {
      return;
    }

    const subscribed =
      await application.googlePlayPurchaseManager.getSubscriptionStatus(
        subscription.token
      );

    await application.subscriptionRepository.update(subscription.token, {
      cancelled: !subscribed,
    });
    await application.userRepository.update(userId, { subscribed });
  });
