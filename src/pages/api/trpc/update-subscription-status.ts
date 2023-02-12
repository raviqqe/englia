import { z } from "zod";
import { authorizationMiddleware } from "./middleware";
import { t } from "./trpc";

export const updateSubscriptionStatus = t.procedure
  .use(authorizationMiddleware)
  .input(z.void())
  .output(z.void())
  .mutation(async ({ ctx: { application, userId } }) => {
    const token = await application.purchaseTokenRepository.findByUserId(
      userId
    );

    if (!token) {
      return;
    }

    const subscribed =
      await application.googlePlayPurchaseManager.getSubscriptionStatus(
        token.token
      );

    if (!subscribed) {
      await application.purchaseTokenRepository.delete(token.token);
    }

    await application.userRepository.set(userId, {
      subscribed,
    });
  });
