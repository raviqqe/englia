import { z } from "zod";
import { authorizationMiddleware } from "./middleware";
import { t } from "./trpc";

export const updateSubscriptionStatus = t.procedure
  .use(authorizationMiddleware)
  .input(z.void())
  .output(z.void())
  .mutation(async ({ ctx: { application, userId } }) => {
    const user = await application.userRepository.get(userId);

    if (!user.googlePlayPurchaseToken) {
      return;
    }

    const subscribed =
      await application.googlePlayPurchaseManager.getSubscriptionStatus(
        user.googlePlayPurchaseToken
      );

    await application.userRepository.set(userId, {
      googlePlayPurchaseToken: subscribed ? user.googlePlayPurchaseToken : null,
      subscribed,
    });
  });
