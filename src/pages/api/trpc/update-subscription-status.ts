import { z } from "zod";
import { authorizationMiddleware } from "./middleware";
import { t } from "./trpc";

export const updateSubscriptionStatus = t.procedure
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

    if (!subscribed) {
      await application.subscriptionRepository.update(subscription.token, {
        cancelled: true,
      });
    }

    await application.userRepository.update(userId, { subscribed });
  });
