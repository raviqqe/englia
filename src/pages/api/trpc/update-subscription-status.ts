import { authorizationMiddleware } from "./middleware";
import { t } from "./trpc";
import { z } from "zod";

export const updateSubscriptionStatus = t.procedure
  .use(authorizationMiddleware)
  .input(z.object({}))
  .output(z.null())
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

    return null;
  });
