import { z } from "zod";
import { authorizationMiddleware } from "./middleware";
import { t } from "./trpc";

export const updateSubscriptionStatus = t.procedure
  .use(authorizationMiddleware)
  .input(z.never())
  .output(z.unknown())
  .mutation(async ({ ctx: { application, userId } }) => {
    const user = await application.userRepository.get(userId);

    if (user.googlePlayPurchaseToken) {
      await application.userRepository.set(userId, {
        ...user,
        subscribed:
          await application.googlePlayPurchaseManager.getSubscriptionStatus(
            user.googlePlayPurchaseToken
          ),
      });
    }
  });
